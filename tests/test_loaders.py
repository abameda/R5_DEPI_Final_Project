"""Offline tests for loading the team's cleaned dataset (tiny fixture file)."""
import gzip
import json
import sys
from pathlib import Path

import pandas as pd
import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
import loaders  # noqa: E402

COLUMNS = ["record_id", "source_dataset", "title_clean", "company_clean", "country_standardized",
           "skills_base_raw", "salary_value_type", "salary_annual_salary_usd", "source_row_json"]


def _row(dataset, title, company, country, original, skills_before="", value_type="missing", usd=""):
    return {"record_id": f"{dataset}:{title}", "source_dataset": dataset, "title_clean": title,
            "company_clean": company, "country_standardized": country, "skills_base_raw": skills_before,
            "salary_value_type": value_type, "salary_annual_salary_usd": usd,
            "source_row_json": json.dumps(original)}


@pytest.fixture
def team_file(tmp_path):
    rows = [
        # Kaggle row: the team made up a salary (estimated_synthetic) -> must not be loaded
        _row("international_jobs", "Data Analyst", "Acme", "United States",
             {"job_title": "Data  Analyst", "company_name": "Acme ", "job_location": "Austin, TX",
              "job_country": "United States", "job_via": "via LinkedIn", "job_schedule_type": "Full-time",
              "job_work_from_home": "True", "search_location": "Texas, United States",
              "job_posted_date": "2023-03-01 10:00:00", "job_skills": "['python', 'sql']",
              "job_title_short": "Data Analyst", "salary_year_avg": "", "salary_hour_avg": ""},
             value_type="estimated_synthetic", usd="150950"),
        # Kaggle row with its own (source) salary
        _row("international_jobs", "Data Engineer", "Beta", "Germany",
             {"job_title": "Data Engineer", "company_name": "Beta", "job_location": "Berlin",
              "job_country": "Germany", "job_via": "via Indeed", "job_schedule_type": "Full-time",
              "job_work_from_home": "False", "search_location": "Germany",
              "job_posted_date": "2023-05-01 10:00:00", "job_skills": "['spark']",
              "job_title_short": "Data Engineer", "salary_year_avg": "90000.0", "salary_hour_avg": ""},
             value_type="source_reported_unverified"),
        # Merged file, Kaggle 'Sudan' search row: the team's country (real location) wins
        _row("merged_tech_jobs", "Data Scientist", "Gamma", "United States",
             {"record_origin": "File 2: Arab_Tech_Jobs_Filtered_mayar", "source": "via LinkedIn", "id": "42",
              "title": "Data Scientist", "company": "Gamma", "location_raw": "Anywhere", "city": "",
              "country": "United States", "job_country": "Sudan", "job_work_from_home": "1",
              "job_type": "Full-time", "description": "", "skills": "python, sql",
              "skills_source": "Original (from source data)", "skills_added_count": "0",
              "salary": "", "salary_source": "No data found yet", "salary_year_avg": "", "salary_hour_avg": "",
              "job_posted_date": "2023-07-01 00:00:00", "updated": "", "link": "",
              "search_keyword": "", "search_location": "Sudan", "job_title_short": "Data Scientist",
              "category": ""}),
        # API board row: observed skills = the list before the team added skills
        _row("jooble_careerjet_jobs", "Backend Developer", "Delta", "India",
             {"id": "abc", "source": "careerjet", "title": "Backend Developer", "company": "Delta",
              "location_raw": "Pune", "country": "India", "job_type": "", "description": "Build APIs...",
              "skills": "Java, Spring, Docker", "salary": "$120k - $140k", "updated": "Fri, 16 Oct 2026 07:29:54 GMT",
              "link": "https://example.org/j/abc", "category": "software", "city": "Pune", "search_keyword": "java"},
             skills_before="Java"),
    ]
    path = tmp_path / "team.csv.gz"
    with gzip.open(path, "wt", encoding="utf-8", newline="") as f:
        pd.DataFrame(rows, columns=COLUMNS).to_csv(f, index=False)
    return path


def test_team_file_maps_every_source_to_staging_rows(team_file):
    df = loaders.load_team_cleaned(team_file)
    assert list(df.columns) == loaders.STAGING_COLUMNS
    assert df["source_dataset"].tolist() == ["kaggle_2023_international", "kaggle_2023_international",
                                             "kaggle_2023_arab_search", "jooble_careerjet_foreign"]
    # the team's cleaned title / company replace the raw spellings
    assert df.loc[0, "title"] == "Data Analyst" and df.loc[0, "company"] == "Acme"
    assert df.loc[0, "work_mode_raw"] == "Remote" and df.loc[1, "work_mode_raw"] == "On-site"
    assert df.loc[0, "source_platform"] == "LinkedIn"


def test_team_generated_salaries_stay_out_of_the_salary_fields(team_file):
    df = loaders.load_team_cleaned(team_file)
    assert pd.isna(df.loc[0, "salary_min"]) and pd.isna(df.loc[0, "salary_text"])
    # a salary from the source row itself is kept
    assert df.loc[1, "salary_min"] == 90000 and df.loc[1, "salary_period"] == "year"
    assert df.loc[3, "salary_text"] == "$120k - $140k" and not df.loc[3, "salary_is_estimate"]
    # the generated amount is kept apart, only for rows the team marked estimated_synthetic
    assert df.loc[0, "salary_team_estimate_usd"] == 150950
    assert df["salary_team_estimate_usd"].notna().sum() == 1


def test_team_country_replaces_the_search_location(team_file):
    row = loaders.load_team_cleaned(team_file).iloc[2]
    assert row["country_raw"] == "United States"
    assert row["work_mode_raw"] == "Remote"
    assert row["skills_observed_raw"] == "python, sql"


def test_api_board_observed_skills_come_from_the_base_list(team_file):
    row = loaders.load_team_cleaned(team_file).iloc[3]
    assert row["skills_raw"] == "Java, Spring, Docker"
    assert row["skills_observed_raw"] == "Java"


def test_unmapped_team_source_is_an_error(tmp_path):
    path = tmp_path / "team.csv.gz"
    with gzip.open(path, "wt", encoding="utf-8", newline="") as f:
        pd.DataFrame([_row("new_source", "X", "Y", "Z", {"title": "X"})], columns=COLUMNS).to_csv(f, index=False)
    with pytest.raises(ValueError, match="new_source"):
        loaders.load_team_cleaned(path)


def test_missing_team_file_explains_where_to_get_it(tmp_path):
    with pytest.raises(FileNotFoundError, match="jobs_cleaned_audited"):
        loaders.load_team_cleaned(tmp_path / "jobs_cleaned_audited.csv.gz")
