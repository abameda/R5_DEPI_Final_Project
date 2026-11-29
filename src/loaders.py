"""Loaders: the team's cleaned dataset (and our own API collection) -> staging rows.

The input is the team's audited file `data/raw/jobs_cleaned_audited.csv.gz`
(775,155 rows, one per row of the seven original source files). Each of its
rows keeps the untouched source row in `source_row_json`; the team's cleaning
adds whitespace-normalized title/company (`title_clean`, `company_clean`) and a
country rebuilt from the real location (`country_standardized`).

Every source keeps its own mapping function (US-11): it receives that source's
original rows - with the team's cleaned title, company and country already put
in place of the raw ones - and returns a DataFrame with the same "staging"
columns (STAGING_COLUMNS). Nothing is cleaned here except what is specific to
one source (e.g. unpacking the JSON-like company field of startup.jobs). The
shared cleaning rules live in clean_utils.py and are applied once, to all
sources together, in pipeline.py.

The team file also carries salary amounts the team *generated*
(`salary_value_type = estimated_synthetic`, 715k rows): for postings that state
no pay, the median of the real salaries for the same role family and seniority
(`salary_estimation_method = synthetic_global_family_seniority_median`). They
are not pay from any posting or salary survey, so they never enter the salary
fields: posting and benchmark salaries come from the original source rows only.
The generated amount is kept in its own column, `salary_team_estimate_usd`, so
the dashboard can show it as a clearly labelled team estimate.

Adding a new source = write a mapping function + add it to TEAM_SOURCES (or a
new loader to LOADERS for data that is not in the team file).
"""
from __future__ import annotations

import ast
import json
from pathlib import Path
from typing import Callable, NamedTuple

import duckdb
import numpy as np
import pandas as pd

RAW = Path(__file__).resolve().parents[1] / "data" / "raw"
TEAM_FILE = RAW / "jobs_cleaned_audited.csv.gz"

STAGING_COLUMNS = [
    "source_dataset",     # which source the row came from
    "source_platform",    # the job board / API inside that source (LinkedIn, jooble ...)
    "source_record_id",   # id inside the source, if any
    "title", "company", "location", "city", "country_raw",
    "work_mode_raw",      # explicit remote/on-site information, if the source has it
    "job_type_raw", "description",
    "skills_raw",         # final skill list (original + skills the team added)
    "skills_observed_raw",  # only the skills present in the data as collected (per-skill provenance)
    "salary_text",        # free salary text to parse, OR the numeric fields below
    "salary_min", "salary_max", "salary_currency", "salary_period",
    "salary_is_estimate", # True = market benchmark added by the team, not the posting's pay
    "salary_team_estimate_usd",  # annual USD the team generated for a posting with no pay (never mixed in)
    "posted_raw", "url", "search_keyword",
    "role_hint",          # a category the source already gives (used as fallback)
]


def _finish(df: pd.DataFrame) -> pd.DataFrame:
    """Add missing staging columns and return them in a fixed order."""
    for col in STAGING_COLUMNS:
        if col not in df:
            df[col] = np.nan
    return df[STAGING_COLUMNS]


def _num(s: pd.Series) -> pd.Series:
    """Source values arrive as text in source_row_json ('136000.0', '')."""
    return pd.to_numeric(s, errors="coerce")


# ---------------------------------------------------------------------------
# One mapping per original source. `df` = that source's original rows.
def _api_board_file(df: pd.DataFrame, dataset: str) -> pd.DataFrame:
    """Shared mapping for the three sources with the same 16-column API layout
    (Jooble/Careerjet, remote boards, startup.jobs). `skills_before` is the
    skill list of the file as collected, before the team added skills (the
    team's `skills_base_raw`): it gives the observed skills of each posting."""
    return df.assign(
        source_dataset=dataset, source_platform=df["source"], source_record_id=df["id"],
        location=df["location_raw"], country_raw=df["country"], job_type_raw=df["job_type"],
        skills_raw=df["skills"], skills_observed_raw=df["skills_before"],
        salary_text=df["salary"], salary_is_estimate=False,
        posted_raw=df["updated"], url=df["link"], role_hint=df["category"],
    )


def map_jooble_careerjet(df: pd.DataFrame) -> pd.DataFrame:
    """Jooble + Careerjet REST APIs, foreign (non-Arab) countries. 18.6k rows.
    Descriptions are API *snippets* (short, with '...'), not full texts."""
    return _finish(_api_board_file(df, "jooble_careerjet_foreign"))


def map_remote_boards(df: pd.DataFrame) -> pd.DataFrame:
    """RemoteOK, We Work Remotely, Himalayas, Arbeitnow, Jobicy, Remotive. 1.1k rows.
    Every row comes from a remote job board -> work_mode_raw = Remote."""
    return _finish(_api_board_file(df, "remote_boards").assign(work_mode_raw="Remote"))


def _literal(value) -> dict:
    """startup.jobs stores dicts as text: "{'name': 'ServiceNow', ...}"."""
    try:
        out = ast.literal_eval(value)
        return out if isinstance(out, dict) else {}
    except (ValueError, SyntaxError):
        return {}


def map_startup_jobs(df: pd.DataFrame) -> pd.DataFrame:
    """startup.jobs API. 3.5k rows, no descriptions.
    `company` and `location_raw` are Python-dict strings; the raw `city` and
    `state_region` columns are broken pieces of that dict, so we re-parse it."""
    df = _api_board_file(df, "startup_jobs")
    loc = df["location_raw"].map(_literal)
    df["company"] = df["company"].map(lambda v: _literal(v).get("name", v))
    df["city"] = loc.map(lambda d: d.get("city"))
    df["location"] = loc.map(lambda d: ", ".join(str(d[k]) for k in ("city", "state", "country") if d.get(k)))
    df["work_mode_raw"] = loc.map(lambda d: "Remote" if d.get("remote") else np.nan)
    return _finish(df)


# Team member's market benchmarks: everything that is NOT "Original" or "No data".
def _merged_salary_is_estimate(source: pd.Series) -> pd.Series:
    s = source.fillna("")
    return ~(s.str.startswith("Original") | s.str.startswith("No data"))


def _merged_observed_skills(skills: pd.Series, source: pd.Series, added: pd.Series) -> pd.Series:
    """Original skills of the merged file. The team appended the skills they
    added at the END of `skills`, one per ';' segment, and recorded how many in
    `skills_added_count`:  'bash, python, aws; Python; SQL; Spark; Airflow; Kafka'
    with 5 added -> original = 'bash, python, aws'.
    Only rows whose skills_source says the list came from the source data or the
    posting text ('Original ...', 'Extracted by reading the job description')
    have original skills; 'Inferred ...' / 'No data ...' rows have none.
    (Checked against the Kaggle `job_type_skills` column: identical lists.)"""
    has_original = source.fillna("").str.match(r"Original|Extracted")
    n_added = added.fillna(0).astype(int)

    def original_part(text, n):
        segments = str(text).split(";")
        return ";".join(segments[: len(segments) - n] if n else segments)

    observed = [original_part(t, n) if ok and isinstance(t, str) else np.nan
                for t, n, ok in zip(skills, n_added, has_original)]
    return pd.Series(observed, index=skills.index)


def map_merged_45k(df: pd.DataFrame) -> pd.DataFrame:
    """The team's merged Excel file (45.6k rows) = two different origins:

    * File 1 'all_tech_jobs'  (6.7k)  - API/board postings with descriptions, 2026
    * File 2 'Arab_Tech_Jobs_Filtered' (38.9k) - the Kaggle 2023 data-jobs dataset
      filtered on *Arab search locations*. WARNING: its `job_country` is the
      SEARCH location (21k rows say 'Sudan' but are US jobs). The team's
      `country` column was rebuilt from the real location, so we use that.
    """
    file2 = df["record_origin"].str.startswith("File 2")
    is_estimate = _merged_salary_is_estimate(df["salary_source"])
    has_salary = ~df["salary_source"].fillna("No data").str.startswith("No data")

    # File 2 original salaries come as numbers (Kaggle dataset, USD).
    year, hour = _num(df["salary_year_avg"]), _num(df["salary_hour_avg"])
    numeric = file2 & ~is_estimate & (year.notna() | hour.notna())
    value = year.fillna(hour)

    wfh = _num(df["job_work_from_home"]).map({1.0: "Remote", 0.0: "On-site"})
    out = pd.DataFrame({
        "source_dataset": np.where(file2, "kaggle_2023_arab_search", "all_tech_jobs"),
        "source_platform": df["source"].str.replace(r"^via\s+", "", regex=True),
        "source_record_id": df["id"],
        "title": df["title"], "company": df["company"], "location": df["location_raw"],
        "city": df["city"], "country_raw": df["country"],
        "work_mode_raw": wfh.where(file2, np.where(df["country"].eq("Worldwide"), "Remote", None)),
        "job_type_raw": df["job_type"], "description": df["description"],
        "skills_raw": df["skills"],
        "skills_observed_raw": _merged_observed_skills(df["skills"], df["skills_source"],
                                                       _num(df["skills_added_count"])),
        "salary_text": df["salary"].where(has_salary & ~numeric),
        "salary_min": value.where(numeric), "salary_max": value.where(numeric),
        "salary_currency": np.where(numeric, "USD", None),
        "salary_period": np.where(numeric, np.where(year.notna(), "year", "hour"), None),
        "salary_is_estimate": is_estimate & has_salary,
        "posted_raw": df["job_posted_date"].fillna(df["updated"]),
        "url": df["link"], "search_keyword": df["search_keyword"].fillna(df["search_location"]),
        "role_hint": df["job_title_short"].fillna(df["category"]),
    })
    return _finish(out)


def map_international(df: pd.DataFrame) -> pd.DataFrame:
    """Kaggle 'data jobs 2023' dataset (Google Jobs), non-Arab search locations.
    705.9k rows - the largest source. No descriptions and no URLs; salaries are
    yearly or hourly averages in USD; skills come from the dataset (original)."""
    year, hour = _num(df["salary_year_avg"]), _num(df["salary_hour_avg"])
    has_salary = year.notna() | hour.notna()
    out = pd.DataFrame({
        "source_dataset": "kaggle_2023_international",
        "source_platform": df["job_via"].str.replace(r"^via\s+", "", regex=True),
        "title": df["job_title"], "company": df["company_name"],
        "location": df["job_location"], "country_raw": df["job_country"],
        "work_mode_raw": np.where(df["job_work_from_home"].eq("True"), "Remote", "On-site"),
        "job_type_raw": df["job_schedule_type"],
        "skills_raw": df["job_skills"], "skills_observed_raw": df["job_skills"],
        "salary_min": year.fillna(hour), "salary_max": year.fillna(hour),
        "salary_currency": np.where(has_salary, "USD", None),
        "salary_period": np.where(year.notna(), "year", np.where(hour.notna(), "hour", None)),
        "salary_is_estimate": False,
        "posted_raw": df["job_posted_date"], "search_keyword": df["search_location"],
        "role_hint": df["job_title_short"],
    })
    return _finish(out)


def map_arab_jobs(df: pd.DataFrame) -> pd.DataFrame:
    """Arab-market postings (439 rows) from three sub-files: Wuzzuf-style
    'arab_tech_jobs', the 'arab_tech_jobs_strict' ATS export and the
    'ArabJobs_Tech_Only' Arabic corpus.

    ArabJobs titles carry the location at the end:
    'مطور ويب - مصمم جرافيك - القاهرة الجديدة - القاهرة' -> the last two
    ' - ' segments (area, city) are removed from the title.
    Salaries: `salary_basis == 'posted'` is real pay, everything else is a
    benchmark the team added (monthly, local currency)."""
    df = df.copy()
    arabjobs = df["source_file"].eq("ArabJobs_Tech_Only")
    parts = df["title"].str.split(" - ")
    df.loc[arabjobs, "title"] = parts[arabjobs].map(lambda p: " - ".join(p[:-2]) if len(p) >= 3 else " - ".join(p))

    salary_local = _num(df["salary_local"])
    salary_known = salary_local.notna()
    out = pd.DataFrame({
        "source_dataset": "arab_jobs",
        "source_platform": df["platform"].fillna(df["source_file"]),
        "source_record_id": df["row_id"],
        "title": df["title"], "company": df["company"], "location": df["location_raw"],
        "city": df["location_raw"], "country_raw": df["country"],
        "work_mode_raw": df["work_mode"].replace({"Not remote": "On-site"}),
        "job_type_raw": df["job_type"], "description": df["description"],
        # `skills_original` is the posting's own skills field before the team edited it
        "skills_raw": df["skills"], "skills_observed_raw": df["skills_original"],
        "salary_min": salary_local.where(salary_known),
        "salary_max": salary_local.where(salary_known),
        "salary_currency": df["salary_currency"].where(salary_known),
        "salary_period": np.where(salary_known, "month", None),
        "salary_is_estimate": salary_known & ~df["salary_basis"].eq("posted"),
        "posted_raw": df["posted_at"], "url": df["apply_url"],
        "role_hint": df["job_track"],
    })
    return _finish(out)


def map_cybersecurity(df: pd.DataFrame) -> pd.DataFrame:
    """Hand-collected cybersecurity postings in the Gulf and Egypt (58 rows)."""
    out = pd.DataFrame({
        "source_dataset": "cybersecurity_manual", "source_platform": "manual collection",
        "title": df["job_title"], "company": df["company_name"],
        "location": df["city"] + ", " + df["country"], "city": df["city"],
        "country_raw": df["country"], "skills_raw": df["required_skills"],
        "skills_observed_raw": df["required_skills"], "salary_text": df["salary"], "salary_is_estimate": False,
        "role_hint": "Cybersecurity",
    })
    return _finish(out)


class TeamSource(NamedTuple):
    """How one source of the team file maps to staging rows: the mapping
    function and the names of the original columns that the team's cleaned
    title / company / country replace."""
    mapping: Callable[[pd.DataFrame], pd.DataFrame]
    title: str
    company: str
    country: str


# team `source_dataset` -> mapping (keys are the team's names; our own names,
# which the dashboard and the cohort rule use, are set by each mapping)
TEAM_SOURCES = {
    "international_jobs": TeamSource(map_international, "job_title", "company_name", "job_country"),
    "merged_tech_jobs": TeamSource(map_merged_45k, "title", "company", "country"),
    "jooble_careerjet_jobs": TeamSource(map_jooble_careerjet, "title", "company", "country"),
    "remote_tech_jobs": TeamSource(map_remote_boards, "title", "company", "country"),
    "startup_jobs": TeamSource(map_startup_jobs, "title", "company", "country"),
    "arab_tech_jobs": TeamSource(map_arab_jobs, "title", "company", "country"),
    "cybersecurity_jobs": TeamSource(map_cybersecurity, "job_title", "company_name", "country"),
}


def load_team_cleaned(path: Path | None = None) -> pd.DataFrame:
    """The team's audited dataset -> staging rows of all seven sources."""
    path = path or TEAM_FILE
    if not path.exists():
        raise FileNotFoundError(
            f"Team dataset not found: {path}\n"
            "Download jobs.csv.gz (= jobs_cleaned_audited.csv.gz) from the team's "
            "Job_Market_Project folder and save it there.")
    con = duckdb.connect()
    team = con.execute(
        """SELECT source_dataset, title_clean, company_clean, country_standardized,
                  skills_base_raw, source_row_json,
                  CASE WHEN salary_value_type = 'estimated_synthetic'
                       THEN salary_annual_salary_usd END AS team_estimate_usd
           FROM read_csv(?, header=true, all_varchar=true, max_line_size=50000000, parallel=false)""",
        [str(path)]).df()
    con.close()
    unknown = set(team["source_dataset"]) - set(TEAM_SOURCES)
    if unknown:
        raise ValueError(f"Team file has sources with no mapping in TEAM_SOURCES: {sorted(unknown)}")

    frames = []
    for name, src in TEAM_SOURCES.items():
        part = team[team["source_dataset"].eq(name)]
        if part.empty:
            continue
        rows = pd.DataFrame.from_records([json.loads(s) for s in part["source_row_json"]], index=part.index)
        rows = rows.replace("", np.nan)
        rows[src.title] = part["title_clean"]
        rows[src.company] = part["company_clean"]
        rows[src.country] = part["country_standardized"]
        rows["skills_before"] = part["skills_base_raw"]
        mapped = src.mapping(rows)  # one staging row per source row, same order
        mapped["salary_team_estimate_usd"] = _num(part["team_estimate_usd"]).to_numpy()
        frames.append(mapped)
    return pd.concat(frames, ignore_index=True)


FRESH = RAW / "fresh"


def load_fresh() -> pd.DataFrame:
    """Postings collected by src/collectors.py from public job APIs, one folder
    per run (data/raw/fresh/<YYYY-MM-DD>/<source>.csv). A posting seen in
    several runs is kept once, from the latest run; one missing from the latest
    run keeps no link (it has closed). Its skills were found in
    the posting's own tags, title and description, so they count as written in
    the posting (observed). No runs yet -> no rows."""
    files = sorted(FRESH.glob("*/*.csv"))
    if not files:
        return _finish(pd.DataFrame())
    df = pd.concat([pd.read_csv(f, dtype=str).assign(collector=f.stem) for f in files], ignore_index=True)
    df = df.sort_values("collected_at").drop_duplicates(["source", "id"], keep="last")
    # A posting missing from its collector's latest run has closed or expired.
    # It stays in the statistics, but its link is dropped so it is never shown
    # as an open job (Himalayas and Jobicy terms ask for exactly this).
    latest = df.groupby("collector")["collected_at"].transform("max")
    df["link"] = df["link"].where(df["collected_at"].eq(latest))
    return _finish(df.assign(
        source_dataset="fresh_api_collection", source_platform=df["source"], source_record_id=df["id"],
        location=df["location_raw"], country_raw=df["country"], work_mode_raw=df["work_mode"],
        job_type_raw=df["job_type"], skills_raw=df["skills"], skills_observed_raw=df["skills"],
        salary_text=df["salary"], salary_is_estimate=False, posted_raw=df["updated"],
        url=df["link"], role_hint=df["category"],
    ))


LOADERS = {
    "team_cleaned": load_team_cleaned,
    "fresh_api_collection": load_fresh,
}
