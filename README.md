# Job Market Intelligence & Skills Analytics — DEPI R5 Final Project

Multi-source job-posting pipeline **and interactive intelligence dashboard** that helps
Egyptian and Arab engineers see where tech opportunities are (Arab, international, remote),
which skills they require, what pay is advertised and what to learn next.
Full planning and requirements: `Project Documentation33_final.pdf`.

The dashboard works on **591,143 unique postings** from 9 sources (159 countries, 1,475
skills). Every figure shows its population and provenance: skills written in the posting vs
added by the team, advertised salaries vs market benchmarks, the 2023 Kaggle archive vs the
2024–26 collection. Findings describe the collected sample, not the whole labour market.

## Quick start

Requires **Python 3.12+** (pinned numpy 2.5 / pandas 3.1) and **Node.js 20+**.

```bash
python -m venv .venv && .venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
# put the team's cleaned dataset in data/raw/ (see "Data"), then:
python src/pipeline.py                                 # -> data/processed/ + reports/        (~4 min)
python src/build_analytics.py                          # -> data/analytics/jmi.duckdb        (~3 s)
cd frontend && npm ci && npm run build && cd ..        # -> frontend/dist
uvicorn api.main:app --port 8000                       # open http://localhost:8000
```

Fresh postings: `python src/collectors.py` (official public job APIs only, at most once a
day) before the pipeline. See [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md) for each source's terms.

No raw data? `python scripts/make_demo_data.py` builds a clearly-labelled **synthetic**
store; run the API with `JMI_DB=data/analytics/demo.duckdb`. Development mode, hosting and
troubleshooting: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Dashboard modules

| | |
|---|---|
| **Overview** | KPIs with denominators, roles, skills (written vs team-added), the role × skill *lattice*, countries, markets, seniority, pay, collections, sources |
| **Job explorer** | server-side search, every filter, sort, pagination, posting detail with skill provenance, the original link and every other board it was posted on |
| **Skills** | demand, technical vs soft, segment lattices, co-occurrence heatmap + network, skill profiles |
| **Salaries** | advertised pay by role/country/seniority/skill/employer with quartiles; benchmarks and the team's generated estimates each in a separate, labelled view |
| **Geography** | choropleth, concentration, country table, Arab League markets, role mix by country |
| **Employers** | directory and profiles (job boards flagged; sample counts, not company size); a report card of how often each employer's postings state pay, skills, seniority and work mode, against the market |
| **Time & cohorts** | monthly trends within 2023 only; the two collections as side-by-side snapshots |
| **Compare markets** | two segments, normalized, with sample-size / cohort / source warnings |
| **Career planner** | target role + your skills → alignment, what to learn next, adjacent roles, matching postings, and where to search: the boards that listed the role's postings |
| **Guided insights / Insight builder** | query-grounded sentences; build and export your own aggregates |
| **Data & methodology** | pipeline counts, completeness, provenance, the Sudan correction, definitions, limits |

Filters live in the URL (shareable links), every chart has a table view and PNG/CSV export,
light and dark themes, keyboard accessible, responsive down to phones.

## Documentation

[Architecture](docs/ARCHITECTURE.md) · [Data catalog](docs/DATA_CATALOG.md) ·
[Metrics](docs/METRICS.md) · [Features](docs/DASHBOARD_FEATURES.md) ·
[Limitations](docs/DATA_LIMITATIONS.md) · [Design system](docs/DESIGN_SYSTEM.md) ·
[Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) ·
[Requirement coverage](docs/FEATURE_COVERAGE.md) ·
[Data sources](docs/DATA_SOURCES.md) · [Competitors & next features](docs/COMPETITORS.md)

## Repository layout

```
data/raw/            the team's cleaned dataset + our API collection (not in git, see "Data" below)
data/processed/      pipeline outputs (not in git)
src/clean_utils.py   reusable cleaning rules (text, PII, country, market, skills, salary)
src/loaders.py       team dataset -> one mapping per original source -> shared staging columns
src/collectors.py    fresh postings from official public job APIs -> data/raw/fresh/
src/pipeline.py      runs everything: load -> clean -> deduplicate -> save + report
scripts/00_peek_raw.py   quick column profile of every raw file
notebooks/01_EDA_and_cleaning.ipynb   EDA of the raw data (problems) and the clean data (findings)
src/skill_taxonomy.py   skill categories (Kaggle's own grouping + documented curated list), display names
src/build_analytics.py  processed CSVs -> DuckDB analytical store for the dashboard
api/                    FastAPI analytics API (filters, queries per module)
frontend/               React + TypeScript dashboard (Vite, Tailwind, ECharts, Playwright tests)
scripts/make_demo_data.py         synthetic demo store for tests and development
scripts/benchmark_api.py          API timings on a store
reports/data_quality_report.md        generated by the pipeline (FR-11)
reports/pipeline_stats.json           the same stage counts, machine-readable
tests/test_clean_utils.py             unit tests for the cleaning rules (NFR-24)
tests/test_api.py                     API + analytics tests (independent pandas checks)
tests/test_integrity_real.py          KPI S1: dashboard figures vs the real data
docs/                                 architecture, data catalog, metrics, limitations, testing ...
```

## Setup

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate     macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
```

## Data

The pipeline reads the team's cleaned and audited dataset. Download `jobs.csv.gz` (202 MB,
775,155 rows, 123 columns) from the team's `Job_Market_Project` OneDrive folder and save it as
`data/raw/jobs_cleaned_audited.csv.gz`. (The three `jobs_cleaned_audited.csv.gz.part-00*`
files in that folder are the same file split in three.)

It holds every row of the seven original source files, each with its untouched source row
(`source_row_json`) plus the team's cleaned title, company and country:

| Team `source_dataset` | Rows | Original file | Source |
|---|---:|---|---|
| `international_jobs` | 705,866 | `International_Tech_Jobs_Filtered.csv` | Kaggle data-jobs 2023 (non-Arab locations) |
| `merged_tech_jobs` | 45,591 | `Merged_Tech_Jobs_45k_…xlsx` | team merge: API postings + Kaggle 2023 Arab locations |
| `jooble_careerjet_jobs` | 18,583 | `tech_jobs_jooble_careerjet_AGNABY…csv` | Jooble + Careerjet APIs |
| `startup_jobs` | 3,543 | `startup_jobs_foreign…csv` | startup.jobs |
| `remote_tech_jobs` | 1,075 | `remote_tech_jobs_foreign…csv` | RemoteOK, WWR, Himalayas, Arbeitnow … |
| `arab_tech_jobs` | 439 | `arab_tech_jobs_…_439.csv` | Wuzzuf-style, ATS exports, ArabJobs corpus |
| `cybersecurity_jobs` | 58 | `cybersecurity_jobs_expanded_6_columns.csv` | manual collection |

The team file also contains salaries the team generated (`salary_value_type =
estimated_synthetic`, 715k rows): for a posting with no pay, the median real salary of the same
role family and seniority, so many postings share one value. They are not pay from a posting or a
salary survey, so they never enter the salary fields (which come from the original source rows
only). They are kept in their own column, `salary_team_estimate_usd`, and the dashboard shows
them only in a separate, labelled "Team estimates" view.
Our own API collection (`data/raw/fresh/`, `src/collectors.py`) is added on top.

## Run

```bash
python src/pipeline.py          # ~2 min -> data/processed/ + reports/data_quality_report.md
python -m pytest -q             # 92 tests (cleaning rules, API, real-data integrity)
cd frontend && npm test && npx playwright test   # 9 unit + 39 end-to-end tests
jupyter notebook notebooks/01_EDA_and_cleaning.ipynb
```

## Outputs

`data/processed/jobs_clean.csv` — one row per unique posting (UTF-8 with BOM, opens correctly in Excel / Power BI):

| Column | Meaning |
|---|---|
| `job_id` | stable unique id |
| `title`, `company`, `description` | cleaned text (encoding fixed, Arabic normalized, emails/phones removed) |
| `role_category`, `seniority` | rule-based from the title (baseline for the ML classifier) |
| `country`, `city`, `location`, `region` | standardized location; `region` = Arab / Non-Arab / Worldwide |
| `market_type` | **Remote** if remote, else **Arab** if in an Arab League country, else **International** |
| `work_mode`, `job_type`, `language` | standardized categories |
| `skills`, `skills_count`, `skills_observed_count` | canonical skills joined by `; `; how many were in the posting data as collected |
| `skills_enriched` | True = some skills were added by the team, not written in the posting |
| `salary_min/max/currency/period`, `salary_usd_annual` | parsed salary, annualized, approx. USD |
| `salary_is_estimate` | True = market benchmark attached by the team, not the posting's pay |
| `salary_team_estimate_usd` | annual USD the team **generated** for a posting with no pay (median for its role family and seniority); never part of `salary_usd_annual` |
| `posted_date`, `posted_year` | Kaggle rows are 2023, API rows Oct 2026 |
| `source_dataset`, `source_platform`, `sources`, `duplicate_count` | provenance; `sources` lists every platform a merged duplicate came from |

`data/processed/job_skills.csv` — long table `(job_id, skill, is_observed)`; `is_observed` = the skill was in the
posting data as collected (False = added by the team). Use it for strict skill-demand analysis.

`data/processed/skills_dim.csv` — one row per skill: `category`, `category_source` (kaggle / curated / none),
`is_technical`.

## Cleaning rules (summary)

1. Each source is loaded by its own function and mapped to one staging layout.
2. Text: `ftfy` encoding repair, Arabic normalization (diacritics, tatweel, أ/إ/آ→ا, ى→ي, Arabic digits), whitespace.
3. Personal data: emails → `[email]`, phone numbers → `[phone]`.
4. Country: aliases unified; the merged file's `job_country` ("Sudan" = search location for 21k US jobs) is ignored; missing countries are read from the location text.
5. Job type (~120 spellings → 6 values), seniority, role category, language.
6. Skills parsed from 3 list formats, synonyms merged (`k8s` → Kubernetes, `.NET`, tag spellings), one display
   spelling each; each (posting, skill) is marked observed or team-added from the original source lists.
7. Salaries parsed from free text (currency, range, `k`, period) → annual USD with fixed approximate rates.
8. Rows without title and clearly non-tech roles (sales, HR, finance) are dropped.
9. Deduplication: exact duplicates, then same title + company + location + country (placeholder companies such as "Confidential" also compare date + description); the most complete copy is kept.

See `reports/data_quality_report.md` for counts at every stage and the known limitations.
