# Graph Report - Business Inteligance  (2026-11-29)

## Corpus Check
- 122 files · ~178,142 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .ico 2, .css 1)

## Summary
- 1300 nodes · 3490 edges · 76 communities (68 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 101 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `72308acd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Geography.tsx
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
- fmtInt
- loaders.py
- Compass journey: design
- Components
- test_loaders.py
- main.py
- tv
- main.tsx
- package.json
- compilerOptions
- Home.tsx
- test_integrity_real.py
- dependencies
- devDependencies
- vercel.json
- Modules
- Data limitations and integrity
- Compass.tsx
- Product
- Data catalog
- Metric definitions
- collectors.py
- Design system
- test_roadmap.py
- Filters
- profile.ts
- Deployment
- Testing and results
- README.md
- app.spec.ts
- BuilderRequest
- Bosla logo — usage guide
- Architecture
- scripts
- Store
- Feature coverage
- Roadmap page: design
- Compare.tsx
- filters.ts
- frontend.md
- AGENTS.md
- CLAUDE.md
- make_demo_data.py
- db.py
- types.ts
- Series
- Review Focus
- Boundary
- Quality.tsx
- Fresh data sources
- filters.py
- standardize_location
- map_merged_45k
- TeamSource
- load_team_cleaned
- CompassDial.tsx
- hooks.ts
- api.ts
- vite.config.ts
- unhandled
- world.ts
- salary_to_usd_annual
- benchmark-ui.mjs

## God Nodes (most connected - your core abstractions)
1. `t()` - 150 edges
2. `fmtInt()` - 73 edges
3. `tv()` - 70 edges
4. `fmtPct()` - 65 edges
5. `get()` - 62 edges
6. `Store` - 57 edges
7. `Filters` - 57 edges
8. `useApi()` - 49 edges
9. `useFilters()` - 47 edges
10. `useProfile()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `test_merged_observed_skills_uses_added_count_suffix()` --calls--> `_merged_observed_skills()`  [INFERRED]
  tests/test_clean_utils.py → src/loaders.py
- `main()` --calls--> `reset_store()`  [EXTRACTED]
  scripts/benchmark_api.py → api/db.py
- `demo()` --calls--> `reset_store()`  [EXTRACTED]
  tests/test_api.py → api/db.py
- `real()` --calls--> `reset_store()`  [EXTRACTED]
  tests/test_integrity_real.py → api/db.py
- `health()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py

## Import Cycles
- None detected.

## Communities (76 total, 7 thin omitted)

### Community 0 - "Geography.tsx"
Cohesion: 0.11
Nodes (31): Lattice(), Band(), Pill(), Skeleton(), fmts(), fmtUsd(), fmtUsdFull(), nf() (+23 more)

### Community 1 - "pipeline.py"
Cohesion: 0.14
Nodes (25): deduplicate(), listings_table(), load_all(), main(), make_job_id(), parse_dates(), DataFrame, Path (+17 more)

### Community 2 - "test_clean_utils.py"
Cohesion: 0.09
Nodes (7): parametrize, Unit tests for the cleaning rules (NFR-24: >= 15 tests). Run from the project…, test_categorize_role(), test_detect_language(), test_parse_salary(), test_platform_family(), test_remove_pii_removes_emails_and_phones()

### Community 3 - "t"
Cohesion: 0.11
Nodes (35): CoverageItem, CoverageStrip(), growOf(), About(), AlsoPostedOn(), Description(), Facts(), JobDetail() (+27 more)

### Community 4 - "Data Quality Report"
Cohesion: 0.17
Nodes (11): Data Quality Report, Known limitations, Language, Market type, Missing values in key fields (% of clean rows), Per source, Posting year, Record counts per pipeline stage (+3 more)

### Community 5 - "clean_utils.py"
Cohesion: 0.12
Nodes (20): Regenerate `KAGGLE_SKILL_TYPES` in src/skill_taxonomy.py. The Kaggle 'data jobs…, clean_title(), detect_language(), normalize_series(), normalize_text(), parse_salary(), parse_skill_list(), platform_family() (+12 more)

### Community 6 - "get"
Cohesion: 0.05
Nodes (49): builder_options(), spa(), _cell(), Neutralize spreadsheet formulas: employer names such as '+OneX' or '@Orchard'., _coverage(), demo(), get(), fixture (+41 more)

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
Cohesion: 0.12
Nodes (39): Chart(), Handler, ADDED(), BarDatum, CohortMonths(), Handle, HBar(), Histogram() (+31 more)

### Community 12 - "fmtInt"
Cohesion: 0.14
Nodes (52): FilterBar(), Population(), Match(), KeyPoints(), PayLands(), useApi(), drillHref(), fmtInt() (+44 more)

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
Cohesion: 0.19
Nodes (36): get_store(), breakdown(), cached(), career_gap(), career_roadmap(), companies(), company_profile(), crosstab() (+28 more)

### Community 18 - "tv"
Cohesion: 0.17
Nodes (18): ActiveChips(), AsyncFacet(), Facet(), facetLabel(), facets(), groupBy(), more(), MoreFilters() (+10 more)

### Community 19 - "main.tsx"
Cohesion: 0.06
Nodes (34): RouteErrorBoundary(), barState(), Brand(), LinkTo, ModeSwitch(), nav(), NavItem, NavMenu() (+26 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, type, version, cmdk, echarts, @fontsource-variable/geist, @fontsource-variable/readex-pro (+10 more)

### Community 21 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 22 - "Home.tsx"
Cohesion: 0.16
Nodes (14): EMPTY_FILTERS, LOCATION_KEYS, MatchScope, Recency, scopeText(), base, whereOptions(), Where (+6 more)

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
Nodes (15): Compare markets, Dashboard features and navigation, Data & methodology, Employers, Geography, Global exploration, Guided insights, Insight builder (+7 more)

### Community 28 - "Data limitations and integrity"
Cohesion: 0.13
Nodes (15): Data limitations and integrity, Employers, Fresh API collection, Geographic imbalance, It is a sample of postings, not the labour market, Job boards ("Where to search", "Also posted on"), Missing fields, One source dominates (+7 more)

### Community 29 - "Compass.tsx"
Cohesion: 0.12
Nodes (32): ChartHandle, Button(), Callout(), ChartPanel(), csvCell(), Empty(), Guard(), IconButton() (+24 more)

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
Nodes (49): add_skills(), arbeitnow(), ashby(), collect(), epoch(), fetch_json(), greenhouse(), himalayas() (+41 more)

### Community 34 - "Design system"
Cohesion: 0.17
Nodes (11): Accessibility, Charts, Colour, Components, Data colours (qamariyya stained glass), Design system, Direction, Interaction patterns (+3 more)

### Community 35 - "test_roadmap.py"
Cohesion: 0.26
Nodes (13): excluded(), market_premium(), Pay premium of a skill over its role, compared market by market. premium =…, cell(), names(), Pure roadmap helpers: stage assignment and within-market pay premium., row(), test_core_is_capped_and_overflow_dropped() (+5 more)

### Community 36 - "Filters"
Cohesion: 0.07
Nodes (42): Filters, BaseModel, Extra condition on job_skills rows for skill metrics., `WITH f AS (filtered jobs)` prefix used by most queries., Only the filters that differ from the defaults (for display/provenance)., Copy with some filters reset, e.g. to compute a chart's own breakdown., SQL condition over the `jobs` table (aliased) + its parameters., Human-readable labels, thresholds and small statistics helpers shared by the… (+34 more)

### Community 37 - "profile.ts"
Cohesion: 0.11
Nodes (18): broaderWhere(), EMPTY, isWhere(), listeners, Profile, read(), readProfile(), snapshot (+10 more)

### Community 38 - "Deployment"
Cohesion: 0.20
Nodes (9): Configuration, Deployment, Development mode (hot reload), Hosted option (only with the data owners' agreement), If `data/processed/` is locked, Local (recommended for the DEPI demo), Rebuilding after data changes, Vercel (real store, deployed from the CLI) (+1 more)

### Community 39 - "Testing and results"
Cohesion: 0.20
Nodes (10): Analytics integrity (KPI S1), API (real store, `python scripts/benchmark_api.py --runs 5`), End-to-end scenarios, Independent reviews, Not covered, Performance, Pipeline, Summary (+2 more)

### Community 40 - "README.md"
Cohesion: 0.21
Nodes (5): Competitors and next features, Proposed next features (need approval), Shipped in this round, The data gap to fix before anything else, What job seekers in Egypt and the Gulf use today

### Community 41 - "app.spec.ts"
Cohesion: 0.15
Nodes (4): ROUTES, routes, @axe-core/playwright, @playwright/test

### Community 42 - "BuilderRequest"
Cohesion: 0.18
Nodes (12): builder_csv(), builder_run(), compare_view(), CompareRequest, BaseModel, BuilderRequest, BaseModel, Reject nonsensical combinations; return (code, text) warnings for legitimate-… (+4 more)

### Community 43 - "Bosla logo — usage guide"
Cohesion: 0.25
Nodes (7): Bosla logo — usage guide, Colour, Construction, Files (`final/`), In the product, Open items, Rules

### Community 44 - "Architecture"
Cohesion: 0.29
Nodes (7): Architecture, Backend layout, Decisions, Flow, Front-end layout, Performance (measured), Security and reliability

### Community 45 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, preview, test, typecheck

### Community 46 - "Store"
Cohesion: 0.13
Nodes (39): Store, share(), insights(), _pct(), Interactive Insight Builder + guided insights. The builder only combines…, compare(), _main_cohort(), Market Comparison Studio: two filter sets side by side. Every number is… (+31 more)

### Community 47 - "Feature coverage"
Cohesion: 0.33
Nodes (5): 1. Project requirements (Project Documentation, section 3), 2. Brief modules (A–L), 3. Data-to-feature coverage matrix, 4. Deliberately excluded or partial, Feature coverage

### Community 48 - "Roadmap page: design"
Cohesion: 0.15
Nodes (12): Anti-goals (a failure even if it works), API, Exclude list, Goals, Left to the builder, Non-goals, Roadmap page: design, roadmap.sh links (+4 more)

### Community 49 - "Compare.tsx"
Cohesion: 0.17
Nodes (13): filterBody(), Compare(), currentSegment(), EDIT_DIMS, groupWords(), MetricRow, PRESETS, readSegment() (+5 more)

### Community 50 - "filters.ts"
Cohesion: 0.24
Nodes (10): JobSearch(), activeCount(), FilterKey, filterParams(), isFilterKey(), LIST_KEYS, ListKey, parseFilters() (+2 more)

### Community 55 - "make_demo_data.py"
Cohesion: 0.18
Nodes (11): generate(), DataFrame, Path, Generate a SMALL, SYNTHETIC dataset with the same schema as the pipeline…, write(), build(), main(), Path (+3 more)

### Community 56 - "db.py"
Cohesion: 0.10
Nodes (11): Any, Path, Read-only access to the DuckDB analytical store + a small result cache. The…, Used by tests to point the API at a different store., Allowed values of every low-cardinality filter (validated on input)., Thread-safe LRU keyed by (endpoint, normalized parameters)., reset_store(), ResultCache (+3 more)

### Community 57 - "types.ts"
Cohesion: 0.09
Nodes (29): CategoryRow, CoLink, Cooc, Count, CountryRow, GapSkill, Geo, Kpis (+21 more)

### Community 58 - "Series"
Cohesion: 0.25
Nodes (11): categorize_role(), _contains(), infer_seniority(), Series, Collapse ~100 spellings ('full_time', "['Full-Time']", 'Vollzeit',…, str.contains with plain "(...)" groups turned into "(?:...)" groups (we only…, standardize_job_type(), Keep postings whose title is a tech role (the pipeline's own rule), so general… (+3 more)

### Community 59 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Review Focus, Roadmap Page Implementation Plan, Task 1: Pure roadmap helpers, Task 2: Roadmap query and endpoint, Task 3: Roadmap page

### Community 61 - "Quality.tsx"
Cohesion: 0.22
Nodes (7): FIELDS, MissingCell(), pipe(), PIPELINE_AR, Q, Quality(), SECTIONS()

### Community 62 - "Fresh data sources"
Cohesion: 0.40
Nodes (5): Checked and not used, Fresh data sources, Off by default, Rules for the dashboard, Sources used by default (no key)

### Community 63 - "filters.py"
Cohesion: 0.25
Nodes (6): filters_from_query(), date, Query, The global filter set shared by every analytical endpoint. Filters arrive as…, Where postings are listed: per-platform coverage of a segment ("Where should I…, where_to_search()

### Community 64 - "standardize_location"
Cohesion: 0.17
Nodes (11): assign_market_type(), country_from_location(), infer_work_mode(), is_worldwide(), Map country spellings to one name. Worldwide/unknown -> NaN., Find a country name inside free location text, for rows whose country column is…, Documented rule (FR-04), checked in this order: 1. Remote -> the posting is…, Remote' / 'Hybrid' if any of the given text columns says so. (+3 more)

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
Cohesion: 0.54
Nodes (6): at(), CompassDial(), isRtl(), dialAngle(), useCountUp(), usePrefersReducedMotion()

### Community 69 - "hooks.ts"
Cohesion: 0.27
Nodes (9): TopBar(), AR_LABELS, getTheme(), listeners, PAGE_KEYS, setTheme(), Theme, useTheme() (+1 more)

### Community 70 - "api.ts"
Cohesion: 0.36
Nodes (7): ApiError, apiGet(), apiPost(), buildQuery(), handle(), Params, usePost()

### Community 71 - "vite.config.ts"
Cohesion: 0.40
Nodes (3): @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 72 - "unhandled"
Cohesion: 0.32
Nodes (8): cache_headers(), raw_rate_limit(), timing(), unhandled(), Exception, exception_handler, middleware, Request

### Community 74 - "salary_to_usd_annual"
Cohesion: 0.67
Nodes (3): DataFrame, Mid-point of min/max, annualized and converted to USD. Values outside 500 -…, salary_to_usd_annual()

## Knowledge Gaps
- **341 isolated node(s):** `ROUTES`, `name`, `private`, `version`, `type` (+336 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 575 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `Geography.tsx`, `hooks.ts`, `Salary.tsx`, `fmtInt`, `Compare.tsx`, `tv`, `main.tsx`, `filters.ts`, `Quality.tsx`, `Home.tsx`, `Boundary`, `Compass.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Why does `react` connect `Compass.tsx` to `Geography.tsx`, `t`, `CompassDial.tsx`, `hooks.ts`, `profile.ts`, `Salary.tsx`, `fmtInt`, `Compare.tsx`, `tv`, `main.tsx`, `package.json`, `Home.tsx`, `Quality.tsx`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Why does `Filters` connect `Filters` to `main.py`, `BuilderRequest`, `Store`, `filters.py`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `tv()` (e.g. with `list()` and `Chip()`) actually correct?**
  _`tv()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ROUTES`, `name`, `private` to the rest of the system?**
  _341 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Geography.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1066066066066066 - nodes in this community are weakly interconnected._
- **Should `pipeline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._