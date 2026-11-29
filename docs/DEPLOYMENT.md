# Deployment

## Local (recommended for the DEPI demo)

Requirements: Python 3.12+ (developed on 3.14), Node.js 20+ (developed on 24), ~2 GB free
disk, the team's cleaned dataset (`jobs.csv.gz` from the team's OneDrive folder).

```bash
# 1. Python environment
python -m venv .venv
# Windows: .venv\Scripts\activate     macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

# 2. Data: save the team's jobs.csv.gz as data/raw/jobs_cleaned_audited.csv.gz, then
python src/pipeline.py            # ~4 min   -> data/processed/ + reports/
python src/build_analytics.py     # ~3 s     -> data/analytics/jmi.duckdb

# 3. Front end
cd frontend
npm ci
npm run build                     # -> frontend/dist
cd ..

# 4. Run: one process serves the API and the dashboard
uvicorn api.main:app --port 8000
# open http://localhost:8000
```

### Development mode (hot reload)

```bash
uvicorn api.main:app --port 8000 --reload
cd frontend && npm run dev        # http://localhost:5173, proxies /api to :8000
```

Set `JMI_API` to point Vite at another API address.

### Without the restricted data (synthetic demo)

```bash
python scripts/make_demo_data.py              # data/demo/ + data/analytics/demo.duckdb
JMI_DB=data/analytics/demo.duckdb uvicorn api.main:app --port 8000
```

On Windows PowerShell: `$env:JMI_DB = "data/analytics/demo.duckdb"; uvicorn api.main:app --port 8000`.
The dashboard shows a red "Synthetic demo data" banner on every page; never cite its numbers.

### If `data/processed/` is locked

If a CSV is open in Excel the pipeline cannot overwrite it. Either close it or write
elsewhere and build from there:

```bash
python src/pipeline.py --out data/processed_staging
python src/build_analytics.py --processed data/processed_staging --stats reports/pipeline_stats.json
```

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `JMI_DB` | `data/analytics/jmi.duckdb` | Analytical store the API opens (read-only) |
| `JMI_API` | `http://127.0.0.1:8000` | Where the Vite dev server proxies `/api` |
| `PYTHON` | `.venv` interpreter | Interpreter used by the Playwright test servers |

No secrets or API keys are needed. Nothing sensitive is committed; `data/raw`,
`data/processed*`, `data/analytics`, `data/demo`, `frontend/node_modules` and
`frontend/dist` are git-ignored.

## Hosted option (only with the data owners' agreement)

The raw third-party data must not be redistributed (NFR-08). Hosting the dashboard publishes
aggregates **and** individual postings (one page at a time). Before any public deployment,
confirm the terms of each source (Kaggle dataset licence, job-board/API terms) and consider
running the hosted copy on the synthetic store or with the explorer disabled.

If approved, the app is one container-free process and fits a small VM or a free-tier
service that runs Python (e.g. a 1 vCPU / 1 GB instance):

1. Build the store and the front end locally (steps 2–3 above).
2. Copy the repository plus `data/analytics/jmi.duckdb` (~70 MB) and `frontend/dist` to the host.
3. `pip install -r requirements.txt`, then
   `uvicorn api.main:app --host 0.0.0.0 --port 8000 --workers 2` behind HTTPS
   (the platform's TLS or a reverse proxy such as Caddy).
4. Keep the per-client rate limit on raw postings (`RAW_LIMIT_PER_MINUTE` in `api/main.py`);
   if several workers or instances run, move it to the proxy so the limit is shared.

No paid service is required. Nothing has been deployed by this work.

### Vercel (real store, deployed from the CLI)

`vercel.json` deploys the repository as one Vercel project with two
[services](https://vercel.com/docs/services):

| Service | Root | Public path | What it is |
|---|---|---|---|
| `api` | `.` | `/api/*` | FastAPI (`api.main:app`) as a Vercel Function |
| `frontend` | `frontend/` | everything else | Vite build of the dashboard, with an `index.html` fallback for client routes |

The dashboard calls `/api/...` on its own origin from the browser, so the services need no
bindings. The API opens `data/analytics/jmi.duckdb`, which is git-ignored, so deploy from a
machine that has the built store:

```bash
vercel deploy            # preview
vercel deploy --prod     # production
```

`.vercelignore` uploads `data/analytics/jmi.duckdb` and nothing else from `data/` (no raw or
processed files, no archive). Leave `JMI_DB` unset in the Vercel project. A Git-triggered
deploy would have no store, so `vercel.json` turns Git deployments off
(`git.deploymentEnabled: false`); deploy from the CLI only.

Run both services locally with `vercel dev`.

Speed settings (measured on 29 Nov 2026: the app itself answers in ~4 ms, but a request from
Egypt took ~330 ms because the function ran in Washington DC while the visitor entered Vercel
in Frankfurt):

* `"regions": ["fra1"]` runs the API in Frankfurt, the Vercel region closest to Egypt and the Gulf.
* The API marks successful analytics GET answers as cacheable on Vercel's CDN for a day
  (`Vercel-CDN-Cache-Control`) and in the browser for 5 minutes (`CDN_CACHE_SECONDS`,
  `BROWSER_CACHE_SECONDS` in `api/main.py`). Raw postings (`/api/jobs`) and `/api/health`
  are never cached on the CDN. Built assets under `/assets/` are cached for a year (their
  file names change with every build).
* After deploying a **new store**, purge the CDN so nobody gets yesterday's answers:
  `vercel cache purge --type cdn --yes`.

## Rebuilding after data changes

`python src/pipeline.py` → `python src/build_analytics.py` → restart the API (the store is
opened read-only at start-up and the result cache lives in memory).
