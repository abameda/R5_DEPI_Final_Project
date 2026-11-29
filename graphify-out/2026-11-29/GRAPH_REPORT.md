# Graph Report - Business Inteligance  (2026-11-29)

## Corpus Check
- 122 files · ~177,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .ico 2, .css 1)

## Summary
- 1294 nodes · 3467 edges · 74 communities (65 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 101 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e2ee200b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Overview.tsx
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
- fmtInt
- Skills.tsx
- loaders.py
- Compass journey: design
- Components
- test_loaders.py
- share
- salary.py
- main.tsx
- package.json
- compilerOptions
- hooks.ts
- test_integrity_real.py
- dependencies
- devDependencies
- vercel.json
- Modules
- Data limitations and integrity
- Geography.tsx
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
- app.spec.ts
- builder.py
- Bosla logo — usage guide
- Architecture
- scripts
- Store
- Feature coverage
- Roadmap page: design
- filters.py
- filters.ts
- frontend.md
- AGENTS.md
- CLAUDE.md
- compare.py
- db.py
- types.ts
- CompassDial.tsx
- Review Focus
- Boundary
- tv
- Fresh data sources
- Compare.tsx
- vitest
- map_merged_45k
- TeamSource
- load_team_cleaned
- Count
- Competitors and next features
- usePost
- vite.config.ts
- fixture
- benchmark-ui.mjs

## God Nodes (most connected - your core abstractions)
1. `t()` - 150 edges
2. `fmtInt()` - 73 edges
3. `tv()` - 70 edges
4. `fmtPct()` - 65 edges
5. `get()` - 61 edges
6. `Filters` - 57 edges
7. `Store` - 57 edges
8. `useApi()` - 49 edges
9. `useFilters()` - 47 edges
10. `useProfile()` - 35 edges

## Surprising Connections (you probably didn't know these)
- `test_merged_observed_skills_uses_added_count_suffix()` --calls--> `_merged_observed_skills()`  [INFERRED]
  tests/test_clean_utils.py → src/loaders.py
- `real()` --calls--> `reset_store()`  [EXTRACTED]
  tests/test_integrity_real.py → api/db.py
- `main()` --calls--> `reset_store()`  [EXTRACTED]
  scripts/benchmark_api.py → api/db.py
- `demo()` --calls--> `reset_store()`  [EXTRACTED]
  tests/test_api.py → api/db.py
- `builder_options()` --references--> `get()`  [EXTRACTED]
  api/main.py → tests/test_api.py

## Import Cycles
- None detected.

## Communities (74 total, 7 thin omitted)

### Community 0 - "Overview.tsx"
Cohesion: 0.17
Nodes (14): KeyPoints(), Kpi(), Lattice(), fmts(), nf(), COUNTRY_CODES, countryCode(), getLang() (+6 more)

### Community 1 - "pipeline.py"
Cohesion: 0.05
Nodes (46): generate(), DataFrame, Path, Generate a SMALL, SYNTHETIC dataset with the same schema as the pipeline…, write(), clean_text_fields(), deduplicate(), listings_table() (+38 more)

### Community 2 - "test_clean_utils.py"
Cohesion: 0.09
Nodes (7): parametrize, Unit tests for the cleaning rules (NFR-24: >= 15 tests). Run from the project…, test_categorize_role(), test_detect_language(), test_parse_salary(), test_platform_family(), test_remove_pii_removes_emails_and_phones()

### Community 3 - "t"
Cohesion: 0.11
Nodes (36): CoverageItem, CoverageStrip(), growOf(), About(), AlsoPostedOn(), Description(), Facts(), JobDetail() (+28 more)

### Community 4 - "Data Quality Report"
Cohesion: 0.17
Nodes (11): Data Quality Report, Known limitations, Language, Market type, Missing values in key fields (% of clean rows), Per source, Posting year, Record counts per pipeline stage (+3 more)

### Community 5 - "clean_utils.py"
Cohesion: 0.06
Nodes (43): Regenerate `KAGGLE_SKILL_TYPES` in src/skill_taxonomy.py. The Kaggle 'data jobs…, build(), main(), Path, Processed CSVs -> DuckDB analytical store used by the dashboard API. python…, assign_market_type(), categorize_role(), clean_title() (+35 more)

### Community 6 - "get"
Cohesion: 0.05
Nodes (91): get_store(), breakdown(), builder_options(), cached(), career_gap(), career_roadmap(), companies(), company_profile() (+83 more)

### Community 7 - "Job Market Intelligence & Skills Analytics — DEPI R5 Final Project"
Cohesion: 0.20
Nodes (10): Cleaning rules (summary), Dashboard modules, Data, Documentation, Job Market Intelligence & Skills Analytics — DEPI R5 Final Project, Outputs, Quick start, Repository layout (+2 more)

### Community 8 - "Review Focus"
Cohesion: 0.12
Nodes (15): Compass Journey Implementation Plan, Global Constraints, Out of scope (from the spec), Review Focus, Starting point (verified 2026-11-14), Task 0: Save the other session's work as its own commit (needs your go-ahead), Task 1: Profile remembers where you'd work, Task 2: Match scopes and the dial angle (+7 more)

### Community 9 - "load"
Cohesion: 0.40
Nodes (4): load(), DataFrame, Path, Quick peek at every raw file: row count, and per column the dtype, null %,…

### Community 11 - "fmtInt"
Cohesion: 0.11
Nodes (46): Chart(), ChartHandle, Handler, ADDED(), BarDatum, CohortMonths(), Handle, HBar() (+38 more)

### Community 12 - "Skills.tsx"
Cohesion: 0.24
Nodes (24): useApi(), drillHref(), fmtPct(), useFilters(), useParam(), useAdvanced(), Evidence(), LearnNext() (+16 more)

### Community 13 - "loaders.py"
Cohesion: 0.16
Nodes (22): _api_board_file(), _finish(), _literal(), load_fresh(), map_arab_jobs(), map_cybersecurity(), map_international(), map_jooble_careerjet() (+14 more)

### Community 14 - "Compass journey: design"
Cohesion: 0.20
Nodes (9): Anti-goals (a failure even if it works), Approaches considered, Compass journey: design, Constraints, Decided, Goals, Left to the builder, Non-goals (+1 more)

### Community 15 - "Components"
Cohesion: 0.06
Nodes (31): Buttons, Cards / Containers, Chips, Colors, Compass Dial (signature), Components, Coverage Strip (signature), Design System: Bosla (+23 more)

### Community 16 - "test_loaders.py"
Cohesion: 0.22
Nodes (5): fixture, Offline tests for loading the team's cleaned dataset (tiny fixture file)., _row(), team_file(), test_unmapped_team_source_is_an_error()

### Community 17 - "share"
Cohesion: 0.31
Nodes (7): share(), Where postings are listed: per-platform coverage of a segment ("Where should I…, where_to_search(), quality(), Data Quality & Methodology Center: everything is computed from the store…, skill_detail(), by()

### Community 18 - "salary.py"
Cohesion: 0.36
Nodes (8): salary_confidence(), coverage(), histogram(), _period_clause(), Kind, Salary intelligence. `advertised` = the pay written in the posting (or the…, Quantiles of annualized USD salary, overall and per group of `dim`., salary_summary()

### Community 19 - "main.tsx"
Cohesion: 0.06
Nodes (41): RouteErrorBoundary(), barState(), Brand(), JobSearch(), LinkTo, ModeSwitch(), nav(), NavItem (+33 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, type, version, cmdk, echarts, @fontsource-variable/geist, @fontsource-variable/readex-pro (+10 more)

### Community 21 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 22 - "hooks.ts"
Cohesion: 0.11
Nodes (27): ActiveChips(), Facet(), facetLabel(), facets(), FilterBar(), groupBy(), more(), MoreFilters() (+19 more)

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
Cohesion: 0.14
Nodes (13): entrypoint, framework, root, framework, rewrites, root, git, deploymentEnabled (+5 more)

### Community 27 - "Modules"
Cohesion: 0.12
Nodes (15): Compare markets, Dashboard features and navigation, Data & methodology, Employers, Geography, Global exploration, Guided insights, Insight builder (+7 more)

### Community 28 - "Data limitations and integrity"
Cohesion: 0.13
Nodes (15): Data limitations and integrity, Employers, Fresh API collection, Geographic imbalance, It is a sample of postings, not the labour market, Job boards ("Where to search", "Also posted on"), Missing fields, One source dominates (+7 more)

### Community 29 - "Geography.tsx"
Cohesion: 0.09
Nodes (28): Callout(), ChartPanel(), csvCell(), DataTable(), Empty(), ErrorState(), IconButton(), InfoTip() (+20 more)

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
Cohesion: 0.10
Nodes (41): add_skills(), arbeitnow(), ashby(), collect(), epoch(), fetch_json(), greenhouse(), himalayas() (+33 more)

### Community 34 - "Design system"
Cohesion: 0.17
Nodes (11): Accessibility, Charts, Colour, Components, Data colours (qamariyya stained glass), Design system, Direction, Interaction patterns (+3 more)

### Community 35 - "roadmap.py"
Cohesion: 0.14
Nodes (24): Human-readable labels, thresholds and small statistics helpers shared by the…, 95% Wilson score interval for a proportion k/n., Lower bound of the 95% Wilson score interval for a proportion k/n. Used to rank…, wilson_interval(), wilson_lower(), assign_stages(), career_roadmap(), excluded() (+16 more)

### Community 36 - "Filters"
Cohesion: 0.10
Nodes (26): Filters, BaseModel, Extra condition on job_skills rows for skill metrics., `WITH f AS (filtered jobs)` prefix used by most queries., Only the filters that differ from the defaults (for display/provenance)., Copy with some filters reset, e.g. to compute a chart's own breakdown., SQL condition over the `jobs` table (aliased) + its parameters., by_dimension() (+18 more)

### Community 37 - "Compass.tsx"
Cohesion: 0.10
Nodes (48): OptionRow(), Match(), Band(), PayLands(), SkillPicker(), Advanced(), Segmented(), TextLink() (+40 more)

### Community 38 - "Deployment"
Cohesion: 0.20
Nodes (9): Configuration, Deployment, Development mode (hot reload), Hosted option (only with the data owners' agreement), If `data/processed/` is locked, Local (recommended for the DEPI demo), Rebuilding after data changes, Vercel (real store, deployed from the CLI) (+1 more)

### Community 39 - "Testing and results"
Cohesion: 0.20
Nodes (10): Analytics integrity (KPI S1), API (real store, `python scripts/benchmark_api.py --runs 5`), End-to-end scenarios, Independent reviews, Not covered, Performance, Pipeline, Summary (+2 more)

### Community 41 - "app.spec.ts"
Cohesion: 0.15
Nodes (4): ROUTES, routes, @axe-core/playwright, @playwright/test

### Community 42 - "builder.py"
Cohesion: 0.18
Nodes (19): builder_csv(), builder_run(), BuilderRequest, insights(), _metric_sql(), _pct(), BaseModel, Interactive Insight Builder + guided insights. The builder only combines… (+11 more)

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
Cohesion: 0.18
Nodes (15): Any, Store, _attach_skills(), breakdown(), companies(), company_profile(), crosstab(), job_detail() (+7 more)

### Community 47 - "Feature coverage"
Cohesion: 0.33
Nodes (5): 1. Project requirements (Project Documentation, section 3), 2. Brief modules (A–L), 3. Data-to-feature coverage matrix, 4. Deliberately excluded or partial, Feature coverage

### Community 48 - "Roadmap page: design"
Cohesion: 0.15
Nodes (12): Anti-goals (a failure even if it works), API, Exclude list, Goals, Left to the builder, Non-goals, Roadmap page: design, roadmap.sh links (+4 more)

### Community 49 - "filters.py"
Cohesion: 0.40
Nodes (4): filters_from_query(), date, Query, The global filter set shared by every analytical endpoint. Filters arrive as…

### Community 50 - "filters.ts"
Cohesion: 0.23
Nodes (11): buildQuery(), activeCount(), EMPTY_FILTERS, filterBody(), FilterKey, filterParams(), isFilterKey(), parseFilters() (+3 more)

### Community 55 - "compare.py"
Cohesion: 0.21
Nodes (11): compare_view(), CompareRequest, BaseModel, compare(), _main_cohort(), Market Comparison Studio: two filter sets side by side. Every number is…, _segment(), breakdowns() (+3 more)

### Community 56 - "db.py"
Cohesion: 0.14
Nodes (9): Path, Read-only access to the DuckDB analytical store + a small result cache. The…, Used by tests to point the API at a different store., Allowed values of every low-cardinality filter (validated on input)., Thread-safe LRU keyed by (endpoint, normalized parameters)., reset_store(), ResultCache, main() (+1 more)

### Community 57 - "types.ts"
Cohesion: 0.08
Nodes (23): CategoryRow, CoLink, Cooc, CountryRow, GapSkill, Geo, Insight, Job (+15 more)

### Community 58 - "CompassDial.tsx"
Cohesion: 0.62
Nodes (5): at(), CompassDial(), dialAngle(), useCountUp(), usePrefersReducedMotion()

### Community 59 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Review Focus, Roadmap Page Implementation Plan, Task 1: Pure roadmap helpers, Task 2: Roadmap query and endpoint, Task 3: Roadmap page

### Community 61 - "tv"
Cohesion: 0.13
Nodes (18): AsyncFacet(), Guard(), PageHeader(), list(), WhereToSearch(), tv(), drillLabel(), filterName() (+10 more)

### Community 62 - "Fresh data sources"
Cohesion: 0.40
Nodes (5): Checked and not used, Fresh data sources, Off by default, Rules for the dashboard, Sources used by default (no key)

### Community 63 - "Compare.tsx"
Cohesion: 0.15
Nodes (14): LIST_KEYS, ListKey, Compare(), currentSegment(), EDIT_DIMS, groupWords(), MetricRow, PRESETS (+6 more)

### Community 64 - "vitest"
Cohesion: 0.21
Nodes (7): MAP, roadmapLinks(), skillAnchor(), contrast(), css, luminance(), vitest

### Community 65 - "map_merged_45k"
Cohesion: 0.24
Nodes (9): map_merged_45k(), _merged_observed_skills(), _merged_salary_is_estimate(), _num(), Series, Original skills of the merged file. The team appended the skills they added at…, The team's merged Excel file (45.6k rows) = two different origins: * File 1…, Source values arrive as text in source_row_json ('136000.0', ''). (+1 more)

### Community 66 - "TeamSource"
Cohesion: 0.67
Nodes (3): NamedTuple, How one source of the team file maps to staging rows: the mapping function and…, TeamSource

### Community 67 - "load_team_cleaned"
Cohesion: 0.67
Nodes (3): load_team_cleaned(), Path, The team's audited dataset -> staging rows of all seven sources.

### Community 68 - "Count"
Cohesion: 0.24
Nodes (10): Count, Kpis, ReportCard, SalaryStats, SalarySummary, SkillTrend, TopSkills, Segment (+2 more)

### Community 69 - "Competitors and next features"
Cohesion: 0.40
Nodes (5): Competitors and next features, Proposed next features (need approval), Shipped in this round, The data gap to fix before anything else, What job seekers in Egypt and the Gulf use today

### Community 70 - "usePost"
Cohesion: 0.40
Nodes (4): ApiError, apiPost(), handle(), usePost()

### Community 71 - "vite.config.ts"
Cohesion: 0.40
Nodes (3): @tailwindcss/vite, vite, @vitejs/plugin-react

## Knowledge Gaps
- **339 isolated node(s):** `Quick start`, `Dashboard modules`, `Documentation`, `Repository layout`, `Setup` (+334 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 571 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `Overview.tsx`, `Compass.tsx`, `fmtInt`, `Skills.tsx`, `Geography.tsx`, `main.tsx`, `hooks.ts`, `Boundary`, `tv`, `Compare.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Why does `Store` connect `Store` to `roadmap.py`, `Filters`, `get`, `builder.py`, `filters.py`, `share`, `salary.py`, `compare.py`, `db.py`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `Filters` connect `Filters` to `roadmap.py`, `get`, `builder.py`, `Store`, `filters.py`, `share`, `salary.py`, `compare.py`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `tv()` (e.g. with `list()` and `Chip()`) actually correct?**
  _`tv()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Quick start`, `Dashboard modules`, `Documentation` to the rest of the system?**
  _339 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pipeline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05245901639344262 - nodes in this community are weakly interconnected._
- **Should `test_clean_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._