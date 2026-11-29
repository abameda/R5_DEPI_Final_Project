# Graph Report - Business Inteligance  (2026-11-29)

## Corpus Check
- 128 files · ~181,068 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .ico 2, .css 1)

## Summary
- 1342 nodes · 3605 edges · 81 communities (69 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8a4fa283`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- i18n.ts
- pipeline.py
- test_clean_utils.py
- t
- Data Quality Report
- clean_utils.py
- get
- Job Market Intelligence & Skills Analytics — DEPI R5 Final Project
- Review Focus
- load
- export_for_viewing.py
- Salary.tsx
- Skills.tsx
- loaders.py
- Compass journey: design
- Components
- test_loaders.py
- main.py
- fmtInt
- hooks.ts
- package.json
- compilerOptions
- Store
- test_integrity_real.py
- dependencies
- devDependencies
- vercel.json
- Modules
- Data limitations and integrity
- ui.tsx
- Product
- Data catalog
- Metric definitions
- collectors.py
- Design system
- roadmap.py
- Filters
- Compass.tsx
- Deployment
- Testing and results
- README.md
- app.spec.ts
- builder_csv
- Bosla logo — usage guide
- Architecture
- scripts
- share
- Feature coverage
- Roadmap page: design
- Compare.tsx
- Roadmap.tsx
- frontend.md
- AGENTS.md
- CLAUDE.md
- make_demo_data.py
- saved.ts
- Employers.tsx
- market.py
- Review Focus
- vite.config.ts
- tv
- Fresh data sources
- compare_view
- Series
- map_merged_45k
- TeamSource
- load_team_cleaned
- CompassDial.tsx
- builder.py
- meta
- BaseModel
- unhandled
- Geography.tsx
- salary_to_usd_annual
- tokens.test.ts
- fixture
- Kind
- Query
- @playwright/test
- parametrize

## God Nodes (most connected - your core abstractions)
1. `t()` - 161 edges
2. `tv()` - 73 edges
3. `fmtInt()` - 73 edges
4. `fmtPct()` - 65 edges
5. `get()` - 64 edges
6. `useApi()` - 51 edges
7. `useFilters()` - 47 edges
8. `Store` - 44 edges
9. `Filters` - 42 edges
10. `useProfile()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `builder_options()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py
- `spa()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py
- `test_merged_observed_skills_uses_added_count_suffix()` --calls--> `_merged_observed_skills()`  [INFERRED]
  tests/test_clean_utils.py → src/loaders.py
- `health()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py
- `meta()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py

## Import Cycles
- None detected.

## Communities (81 total, 11 thin omitted)

### Community 0 - "i18n.ts"
Cohesion: 0.15
Nodes (13): CoverageItem, CoverageStrip(), growOf(), Kpi(), SkillPicker(), COUNTRY_CODES, countryCode(), Lang (+5 more)

### Community 1 - "pipeline.py"
Cohesion: 0.14
Nodes (25): deduplicate(), listings_table(), load_all(), main(), make_job_id(), parse_dates(), DataFrame, Path (+17 more)

### Community 2 - "test_clean_utils.py"
Cohesion: 0.09
Nodes (7): parametrize, Unit tests for the cleaning rules (NFR-24: >= 15 tests). Run from the project…, test_categorize_role(), test_detect_language(), test_parse_salary(), test_platform_family(), test_remove_pii_removes_emails_and_phones()

### Community 3 - "t"
Cohesion: 0.12
Nodes (37): About(), AlsoPostedOn(), Description(), Facts(), JobDetail(), JobPanel(), noCountry(), noEmployer() (+29 more)

### Community 4 - "Data Quality Report"
Cohesion: 0.17
Nodes (11): Data Quality Report, Known limitations, Language, Market type, Missing values in key fields (% of clean rows), Per source, Posting year, Record counts per pipeline stage (+3 more)

### Community 5 - "clean_utils.py"
Cohesion: 0.12
Nodes (20): Regenerate `KAGGLE_SKILL_TYPES` in src/skill_taxonomy.py. The Kaggle 'data jobs…, clean_title(), detect_language(), normalize_series(), normalize_text(), parse_salary(), parse_skill_list(), platform_family() (+12 more)

### Community 6 - "get"
Cohesion: 0.06
Nodes (45): fixture, parametrize, _coverage(), demo(), get(), API contract + analytics tests on the SYNTHETIC demo store. Every metric is…, skill_share(), test_breakdowns_sum_to_population() (+37 more)

### Community 7 - "Job Market Intelligence & Skills Analytics — DEPI R5 Final Project"
Cohesion: 0.20
Nodes (10): Cleaning rules (summary), Dashboard modules, Data, Documentation, Job Market Intelligence & Skills Analytics — DEPI R5 Final Project, Outputs, Quick start, Repository layout (+2 more)

### Community 8 - "Review Focus"
Cohesion: 0.12
Nodes (15): Compass Journey Implementation Plan, Global Constraints, Out of scope (from the spec), Review Focus, Starting point (verified 2026-11-14), Task 0: Save the other session's work as its own commit (needs your go-ahead), Task 1: Profile remembers where you'd work, Task 2: Match scopes and the dial angle (+7 more)

### Community 9 - "load"
Cohesion: 0.40
Nodes (4): load(), DataFrame, Path, Quick peek at every raw file: row count, and per column the dtype, null %,…

### Community 11 - "Salary.tsx"
Cohesion: 0.14
Nodes (33): ADDED(), BarDatum, CohortMonths(), Handle, HBar(), Histogram(), LineSeries, MonthLines() (+25 more)

### Community 12 - "Skills.tsx"
Cohesion: 0.22
Nodes (25): AsyncFacet(), FilterBar(), Population(), useApi(), useFilters(), useLabels(), useMeta(), useParam() (+17 more)

### Community 13 - "loaders.py"
Cohesion: 0.15
Nodes (24): _api_board_file(), _finish(), _literal(), load_fresh(), map_arab_jobs(), map_cybersecurity(), map_international(), map_jooble_careerjet() (+16 more)

### Community 14 - "Compass journey: design"
Cohesion: 0.20
Nodes (9): Anti-goals (a failure even if it works), Approaches considered, Compass journey: design, Constraints, Decided, Goals, Left to the builder, Non-goals (+1 more)

### Community 15 - "Components"
Cohesion: 0.06
Nodes (31): Buttons, Cards / Containers, Chips, Colors, Compass Dial (signature), Components, Coverage Strip (signature), Design System: Bosla (+23 more)

### Community 16 - "test_loaders.py"
Cohesion: 0.22
Nodes (5): fixture, Offline tests for loading the team's cleaned dataset (tiny fixture file)., _row(), team_file(), test_unmapped_team_source_is_an_error()

### Community 17 - "main.py"
Cohesion: 0.17
Nodes (40): get_store(), breakdown(), builder_options(), cached(), career_gap(), career_roadmap(), companies(), company_profile() (+32 more)

### Community 18 - "fmtInt"
Cohesion: 0.23
Nodes (20): Lattice(), drillHref(), fmtInt(), fmtPct(), fmtPp(), getLang(), isRtl(), Matrix (+12 more)

### Community 19 - "hooks.ts"
Cohesion: 0.06
Nodes (47): ActiveChips(), Facet(), facetLabel(), facets(), groupBy(), more(), Option, OptionRow() (+39 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, type, version, echarts, @fontsource-variable/geist, @fontsource-variable/readex-pro, react-dom (+10 more)

### Community 21 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 22 - "Store"
Cohesion: 0.09
Nodes (19): Any, Path, Read-only access to the DuckDB analytical store + a small result cache. The…, Used by tests to point the API at a different store., Allowed values of every low-cardinality filter (validated on input)., Thread-safe LRU keyed by (endpoint, normalized parameters)., reset_store(), ResultCache (+11 more)

### Community 23 - "test_integrity_real.py"
Cohesion: 0.22
Nodes (15): api(), fixture, KPI S1 - dashboard figures vs. an independent calculation on the REAL data.…, real(), test_figure_01_total_postings(), test_figure_02_countries(), test_figure_03_market_type_counts(), test_figure_04_top_countries() (+7 more)

### Community 24 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, clsx, cmdk, echarts, @fontsource-variable/geist, @fontsource-variable/readex-pro, lucide-react, @radix-ui/react-popover (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.14
Nodes (14): devDependencies, @axe-core/playwright, @playwright/test, tailwindcss, @tailwindcss/vite, @types/geojson, @types/node, @types/react (+6 more)

### Community 26 - "vercel.json"
Cohesion: 0.12
Nodes (15): entrypoint, framework, root, framework, headers, rewrites, root, git (+7 more)

### Community 27 - "Modules"
Cohesion: 0.12
Nodes (16): Compare markets, Dashboard features and navigation, Data & methodology, Employers, Geography, Global exploration, Guided insights, Insight builder (+8 more)

### Community 28 - "Data limitations and integrity"
Cohesion: 0.13
Nodes (15): Data limitations and integrity, Employers, Fresh API collection, Geographic imbalance, It is a sample of postings, not the labour market, Job boards ("Where to search", "Also posted on"), Missing fields, One source dominates (+7 more)

### Community 29 - "ui.tsx"
Cohesion: 0.06
Nodes (30): Boundary, RouteErrorBoundary(), Shell(), Advanced(), csvCell(), DataTable(), ErrorState(), Pill() (+22 more)

### Community 30 - "Product"
Cohesion: 0.15
Nodes (12): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+4 more)

### Community 31 - "Data catalog"
Cohesion: 0.17
Nodes (12): 1. Sources, 2. Tables, 3. Relationships, 4. Coverage, 5. Analytical use cases supported, 6. Data that cannot be used responsibly (and how the dashboard treats it), Data catalog, `job_listings.csv` → store table `job_listings` (one row per posting × platform) (+4 more)

### Community 32 - "Metric definitions"
Cohesion: 0.13
Nodes (15): Career planner, Comparison studio, Counts, Employer report card, Geography, Guided insights, Insight builder, Metric definitions (+7 more)

### Community 33 - "collectors.py"
Cohesion: 0.06
Nodes (51): add_skills(), arbeitnow(), ashby(), collect(), epoch(), fetch_json(), greenhouse(), himalayas() (+43 more)

### Community 34 - "Design system"
Cohesion: 0.17
Nodes (11): Accessibility, Charts, Colour, Components, Data colours (qamariyya stained glass), Design system, Direction, Interaction patterns (+3 more)

### Community 35 - "roadmap.py"
Cohesion: 0.15
Nodes (23): 95% Wilson score interval for a proportion k/n., Lower bound of the 95% Wilson score interval for a proportion k/n. Used to rank…, wilson_interval(), wilson_lower(), assign_stages(), career_roadmap(), excluded(), market_premium() (+15 more)

### Community 36 - "Filters"
Cohesion: 0.10
Nodes (26): Filters, BaseModel, Extra condition on job_skills rows for skill metrics., `WITH f AS (filtered jobs)` prefix used by most queries., Only the filters that differ from the defaults (for display/provenance)., Copy with some filters reset, e.g. to compute a chart's own breakdown., SQL condition over the `jobs` table (aliased) + its parameters., by_dimension() (+18 more)

### Community 37 - "Compass.tsx"
Cohesion: 0.12
Nodes (39): Match(), PayLands(), InfoTip(), Filters, LOCATION_KEYS, matchFilters(), MatchScope, placeName() (+31 more)

### Community 38 - "Deployment"
Cohesion: 0.20
Nodes (9): Configuration, Deployment, Development mode (hot reload), Hosted option (only with the data owners' agreement), If `data/processed/` is locked, Local (recommended for the DEPI demo), Rebuilding after data changes, Vercel (real store, deployed from the CLI) (+1 more)

### Community 39 - "Testing and results"
Cohesion: 0.20
Nodes (10): Analytics integrity (KPI S1), API (real store, `python scripts/benchmark_api.py --runs 5`), End-to-end scenarios, Independent reviews, Not covered, Performance, Pipeline, Summary (+2 more)

### Community 40 - "README.md"
Cohesion: 0.21
Nodes (5): Competitors and next features, Proposed next features (need approval), Shipped in this round, The data gap to fix before anything else, What job seekers in Egypt and the Gulf use today

### Community 42 - "builder_csv"
Cohesion: 0.29
Nodes (8): builder_csv(), builder_run(), _cell(), Neutralize spreadsheet formulas: employer names such as '+OneX' or '@Orchard'., to_csv(), BuilderRequest, post, test_builder_csv_neutralizes_formulas()

### Community 43 - "Bosla logo — usage guide"
Cohesion: 0.25
Nodes (7): Bosla logo — usage guide, Colour, Construction, Files (`final/`), In the product, Open items, Rules

### Community 44 - "Architecture"
Cohesion: 0.29
Nodes (7): Architecture, Backend layout, Decisions, Flow, Front-end layout, Performance (measured), Security and reliability

### Community 45 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, preview, test, typecheck

### Community 46 - "share"
Cohesion: 0.17
Nodes (18): Human-readable labels, thresholds and small statistics helpers shared by the…, salary_confidence(), share(), compare(), _main_cohort(), Market Comparison Studio: two filter sets side by side. Every number is…, _segment(), quality() (+10 more)

### Community 47 - "Feature coverage"
Cohesion: 0.33
Nodes (5): 1. Project requirements (Project Documentation, section 3), 2. Brief modules (A–L), 3. Data-to-feature coverage matrix, 4. Deliberately excluded or partial, Feature coverage

### Community 48 - "Roadmap page: design"
Cohesion: 0.15
Nodes (12): Anti-goals (a failure even if it works), API, Exclude list, Goals, Left to the builder, Non-goals, Roadmap page: design, roadmap.sh links (+4 more)

### Community 49 - "Compare.tsx"
Cohesion: 0.11
Nodes (21): PageHeader(), Segmented(), usePost(), filterBody(), Builder(), METRIC_AR, Options, Result (+13 more)

### Community 50 - "Roadmap.tsx"
Cohesion: 0.14
Nodes (14): EMPTY_FILTERS, FilterKey, LIST_KEYS, SCALAR_KEYS, ScalarKey, base, MAP, roadmapLinks() (+6 more)

### Community 55 - "make_demo_data.py"
Cohesion: 0.18
Nodes (11): generate(), DataFrame, Path, Generate a SMALL, SYNTHETIC dataset with the same schema as the pipeline…, write(), build(), main(), Path (+3 more)

### Community 56 - "saved.ts"
Cohesion: 0.18
Nodes (14): SaveToggle(), MenuLink(), SavedLink(), listeners, MAX_SAVED, read(), readSaved(), SavedJob (+6 more)

### Community 57 - "Employers.tsx"
Cohesion: 0.08
Nodes (35): IconButton(), Panel(), Select(), CategoryRow, CoLink, Cooc, Count, GapSkill (+27 more)

### Community 58 - "market.py"
Cohesion: 0.24
Nodes (19): _attach_skills(), breakdown(), breakdowns(), companies(), company_profile(), crosstab(), job_detail(), jobs_by_ids() (+11 more)

### Community 59 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Review Focus, Roadmap Page Implementation Plan, Task 1: Pure roadmap helpers, Task 2: Roadmap query and endpoint, Task 3: Roadmap page

### Community 60 - "vite.config.ts"
Cohesion: 0.40
Nodes (3): @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 61 - "tv"
Cohesion: 0.12
Nodes (21): Callout(), ChartPanel(), Guard(), list(), WhereToSearch(), tv(), Insight, Insights (+13 more)

### Community 62 - "Fresh data sources"
Cohesion: 0.40
Nodes (5): Checked and not used, Fresh data sources, Off by default, Rules for the dashboard, Sources used by default (no key)

### Community 63 - "compare_view"
Cohesion: 0.50
Nodes (4): compare_view(), CompareRequest, BaseModel, Body

### Community 64 - "Series"
Cohesion: 0.13
Nodes (20): assign_market_type(), categorize_role(), _contains(), country_from_location(), infer_seniority(), infer_work_mode(), is_worldwide(), Series (+12 more)

### Community 65 - "map_merged_45k"
Cohesion: 0.29
Nodes (7): map_merged_45k(), _merged_observed_skills(), _merged_salary_is_estimate(), Series, Original skills of the merged file. The team appended the skills they added at…, The team's merged Excel file (45.6k rows) = two different origins: * File 1…, test_merged_observed_skills_uses_added_count_suffix()

### Community 66 - "TeamSource"
Cohesion: 0.67
Nodes (3): NamedTuple, How one source of the team file maps to staging rows: the mapping function and…, TeamSource

### Community 67 - "load_team_cleaned"
Cohesion: 0.67
Nodes (3): load_team_cleaned(), Path, The team's audited dataset -> staging rows of all seven sources.

### Community 68 - "CompassDial.tsx"
Cohesion: 0.50
Nodes (6): at(), CompassDial(), dialAngle(), useCountUp(), usePrefersReducedMotion(), Counts()

### Community 69 - "builder.py"
Cohesion: 0.23
Nodes (14): BuilderRequest, insights(), _metric_sql(), _pct(), BaseModel, Interactive Insight Builder + guided insights. The builder only combines…, Reject nonsensical combinations; return (code, text) warnings for legitimate-…, run() (+6 more)

### Community 72 - "unhandled"
Cohesion: 0.32
Nodes (8): cache_headers(), raw_rate_limit(), timing(), unhandled(), Exception, exception_handler, middleware, Request

### Community 73 - "Geography.tsx"
Cohesion: 0.13
Nodes (20): Chart(), ChartHandle, Handler, each(), flipBox(), HUE, mirror(), Opt (+12 more)

### Community 74 - "salary_to_usd_annual"
Cohesion: 0.67
Nodes (3): DataFrame, Mid-point of min/max, annualized and converted to USD. Values outside 500 -…, salary_to_usd_annual()

### Community 75 - "tokens.test.ts"
Cohesion: 0.50
Nodes (3): contrast(), css, luminance()

### Community 79 - "@playwright/test"
Cohesion: 0.20
Nodes (4): out, runs, routes, @playwright/test

## Knowledge Gaps
- **345 isolated node(s):** `Global exploration`, `Overview`, `Job explorer`, `Saved jobs (`/saved`)`, `Skills intelligence` (+340 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 588 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `i18n.ts`, `CompassDial.tsx`, `Compass.tsx`, `Geography.tsx`, `Salary.tsx`, `Skills.tsx`, `Compare.tsx`, `fmtInt`, `hooks.ts`, `tv`, `Roadmap.tsx`, `saved.ts`, `Employers.tsx`, `ui.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Why does `react` connect `i18n.ts` to `t`, `CompassDial.tsx`, `Compass.tsx`, `Geography.tsx`, `Skills.tsx`, `Compare.tsx`, `fmtInt`, `hooks.ts`, `package.json`, `tv`, `Roadmap.tsx`, `saved.ts`, `Employers.tsx`, `ui.tsx`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `clsx` connect `i18n.ts` to `t`, `Compass.tsx`, `Geography.tsx`, `Salary.tsx`, `Skills.tsx`, `Compare.tsx`, `fmtInt`, `hooks.ts`, `package.json`, `tv`, `Roadmap.tsx`, `saved.ts`, `Employers.tsx`, `ui.tsx`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `tv()` (e.g. with `JobRow()` and `list()`) actually correct?**
  _`tv()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Global exploration`, `Overview`, `Job explorer` to the rest of the system?**
  _345 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pipeline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `test_clean_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._