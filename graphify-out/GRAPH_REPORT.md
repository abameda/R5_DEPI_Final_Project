# Graph Report - Business Inteligance  (2026-11-29)

## Corpus Check
- 128 files · ~182,501 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .ico 2, .css 1)

## Summary
- 1346 nodes · 3594 edges · 82 communities (69 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1bb90aef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Skills.tsx
- pipeline.py
- test_clean_utils.py
- tv
- Data Quality Report
- clean_utils.py
- get
- Job Market Intelligence & Skills Analytics — DEPI R5 Final Project
- Review Focus
- load
- export_for_viewing.py
- Geography.tsx
- fmtInt
- loaders.py
- Compass journey: design
- Components
- test_loaders.py
- main.py
- t
- Shell.tsx
- package.json
- compilerOptions
- echarts.ts
- test_integrity_real.py
- dependencies
- devDependencies
- vercel.json
- Modules
- Data limitations and integrity
- Employers.tsx
- Product
- Data catalog
- Metric definitions
- collectors.py
- Design system
- roadmap.py
- Filters
- profile.ts
- Deployment
- Testing and results
- app.spec.ts
- builder_csv
- Bosla logo — usage guide
- Architecture
- scripts
- compare.py
- Feature coverage
- Roadmap page: design
- Compare.tsx
- api.ts
- frontend.md
- AGENTS.md
- CLAUDE.md
- format.ts
- saved.ts
- types.ts
- market.py
- Review Focus
- Store
- main.tsx
- Fresh data sources
- Competitors and next features
- labels.py
- map_merged_45k
- TeamSource
- filters.ts
- CompassDial.tsx
- builder.py
- Boundary
- meta
- unhandled
- hooks.ts
- vite.config.ts
- vitest
- .cte
- TopBar
- BaseModel
- @playwright/test
- Query
- parametrize

## God Nodes (most connected - your core abstractions)
1. `t()` - 161 edges
2. `fmtInt()` - 73 edges
3. `tv()` - 73 edges
4. `get()` - 65 edges
5. `fmtPct()` - 65 edges
6. `useApi()` - 51 edges
7. `useFilters()` - 47 edges
8. `Filters` - 38 edges
9. `Store` - 38 edges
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

## Communities (82 total, 11 thin omitted)

### Community 0 - "Skills.tsx"
Cohesion: 0.21
Nodes (18): SkillList(), KeyPoints(), Lattice(), Segmented(), fmtPct(), useParam(), isRtl(), useAdvanced() (+10 more)

### Community 1 - "pipeline.py"
Cohesion: 0.08
Nodes (42): generate(), DataFrame, Path, Generate a SMALL, SYNTHETIC dataset with the same schema as the pipeline…, write(), build(), main(), Path (+34 more)

### Community 2 - "test_clean_utils.py"
Cohesion: 0.09
Nodes (7): parametrize, Unit tests for the cleaning rules (NFR-24: >= 15 tests). Run from the project…, test_categorize_role(), test_detect_language(), test_parse_salary(), test_platform_family(), test_remove_pii_removes_emails_and_phones()

### Community 3 - "tv"
Cohesion: 0.14
Nodes (23): About(), JobDetail(), noCountry(), noEmployer(), JobRow(), Shell(), Callout(), DataTable() (+15 more)

### Community 4 - "Data Quality Report"
Cohesion: 0.17
Nodes (11): Data Quality Report, Known limitations, Language, Market type, Missing values in key fields (% of clean rows), Per source, Posting year, Record counts per pipeline stage (+3 more)

### Community 5 - "clean_utils.py"
Cohesion: 0.07
Nodes (39): Regenerate `KAGGLE_SKILL_TYPES` in src/skill_taxonomy.py. The Kaggle 'data jobs…, assign_market_type(), categorize_role(), clean_title(), _contains(), country_from_location(), detect_language(), infer_seniority() (+31 more)

### Community 6 - "get"
Cohesion: 0.06
Nodes (44): parametrize, _coverage(), get(), API contract + analytics tests on the SYNTHETIC demo store. Every metric is…, skill_share(), test_breakdowns_sum_to_population(), test_builder_rejects_invalid_combinations(), test_builder_share_with_split_uses_group_denominators() (+36 more)

### Community 7 - "Job Market Intelligence & Skills Analytics — DEPI R5 Final Project"
Cohesion: 0.20
Nodes (10): Cleaning rules (summary), Dashboard modules, Data, Documentation, Job Market Intelligence & Skills Analytics — DEPI R5 Final Project, Outputs, Quick start, Repository layout (+2 more)

### Community 8 - "Review Focus"
Cohesion: 0.12
Nodes (15): Compass Journey Implementation Plan, Global Constraints, Out of scope (from the spec), Review Focus, Starting point (verified 2026-11-14), Task 0: Save the other session's work as its own commit (needs your go-ahead), Task 1: Profile remembers where you'd work, Task 2: Match scopes and the dial angle (+7 more)

### Community 9 - "load"
Cohesion: 0.40
Nodes (4): load(), DataFrame, Path, Quick peek at every raw file: row count, and per column the dtype, null %,…

### Community 11 - "Geography.tsx"
Cohesion: 0.08
Nodes (51): ChartHandle, ADDED(), BarDatum, CohortMonths(), Handle, HBar(), Histogram(), LineSeries (+43 more)

### Community 12 - "fmtInt"
Cohesion: 0.14
Nodes (41): Match(), PayLands(), JobSearch(), useApi(), drillHref(), filterParams(), fmtInt(), useFilters() (+33 more)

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

### Community 17 - "main.py"
Cohesion: 0.17
Nodes (40): get_store(), breakdown(), builder_options(), cached(), career_gap(), career_roadmap(), companies(), company_profile() (+32 more)

### Community 18 - "t"
Cohesion: 0.10
Nodes (36): ActiveChips(), AsyncFacet(), Facet(), facetLabel(), facets(), FilterBar(), groupBy(), more() (+28 more)

### Community 19 - "Shell.tsx"
Cohesion: 0.18
Nodes (14): barState(), Brand(), LinkTo, ModeSwitch(), nav(), NavItem, NavMenu(), NO_FILTERS (+6 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, type, version, cmdk, echarts, @fontsource-variable/geist, @fontsource-variable/readex-pro (+10 more)

### Community 21 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 22 - "echarts.ts"
Cohesion: 0.17
Nodes (13): Chart(), Handler, each(), flipBox(), mirror(), Opt, readTokens(), SIDE (+5 more)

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

### Community 29 - "Employers.tsx"
Cohesion: 0.10
Nodes (38): CoverageItem, CoverageStrip(), growOf(), JobPanel(), PERIODS, withPanel, JobList(), Kpi() (+30 more)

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
Cohesion: 0.17
Nodes (21): Lower bound of the 95% Wilson score interval for a proportion k/n. Used to rank…, wilson_lower(), assign_stages(), career_roadmap(), excluded(), market_premium(), Role roadmaps: a role's requested skills ordered into Foundations -> Core ->…, Split ranked skill rows (`skill`, `share`, `wilson_lower`) into disjoint… (+13 more)

### Community 36 - "Filters"
Cohesion: 0.12
Nodes (27): Filters, BaseModel, Extra condition on job_skills rows for skill metrics., Only the filters that differ from the defaults (for display/provenance)., Copy with some filters reset, e.g. to compute a chart's own breakdown., share(), by_dimension(), career_gap() (+19 more)

### Community 37 - "profile.ts"
Cohesion: 0.22
Nodes (12): broaderWhere(), EMPTY, isWhere(), listeners, Profile, read(), readProfile(), snapshot (+4 more)

### Community 38 - "Deployment"
Cohesion: 0.20
Nodes (9): Configuration, Deployment, Development mode (hot reload), Hosted option (only with the data owners' agreement), If `data/processed/` is locked, Local (recommended for the DEPI demo), Rebuilding after data changes, Vercel (real store, deployed from the CLI) (+1 more)

### Community 39 - "Testing and results"
Cohesion: 0.20
Nodes (10): Analytics integrity (KPI S1), API (real store, `python scripts/benchmark_api.py --runs 5`), End-to-end scenarios, Independent reviews, Not covered, Performance, Pipeline, Summary (+2 more)

### Community 42 - "builder_csv"
Cohesion: 0.18
Nodes (12): builder_csv(), builder_run(), compare_view(), CompareRequest, _cell(), Neutralize spreadsheet formulas: employer names such as '+OneX' or '@Orchard'., to_csv(), BaseModel (+4 more)

### Community 43 - "Bosla logo — usage guide"
Cohesion: 0.25
Nodes (7): Bosla logo — usage guide, Colour, Construction, Files (`final/`), In the product, Open items, Rules

### Community 44 - "Architecture"
Cohesion: 0.29
Nodes (7): Architecture, Backend layout, Decisions, Flow, Front-end layout, Performance (measured), Security and reliability

### Community 45 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, e2e, preview, test, typecheck

### Community 46 - "compare.py"
Cohesion: 0.22
Nodes (15): compare(), _main_cohort(), Market Comparison Studio: two filter sets side by side. Every number is…, _segment(), coverage(), histogram(), _period_clause(), Filters (+7 more)

### Community 47 - "Feature coverage"
Cohesion: 0.33
Nodes (5): 1. Project requirements (Project Documentation, section 3), 2. Brief modules (A–L), 3. Data-to-feature coverage matrix, 4. Deliberately excluded or partial, Feature coverage

### Community 48 - "Roadmap page: design"
Cohesion: 0.15
Nodes (12): Anti-goals (a failure even if it works), API, Exclude list, Goals, Left to the builder, Non-goals, Roadmap page: design, roadmap.sh links (+4 more)

### Community 49 - "Compare.tsx"
Cohesion: 0.15
Nodes (14): filterBody(), Compare, Compare(), currentSegment(), EDIT_DIMS, groupWords(), MetricRow, PRESETS (+6 more)

### Community 50 - "api.ts"
Cohesion: 0.36
Nodes (7): ApiError, apiGet(), apiPost(), buildQuery(), handle(), Params, usePost()

### Community 55 - "format.ts"
Cohesion: 0.26
Nodes (13): AlsoPostedOn(), Facts(), period(), Salary(), advertRel(), fmtMonth(), fmts(), fmtUsdFull() (+5 more)

### Community 56 - "saved.ts"
Cohesion: 0.21
Nodes (11): MenuLink(), SavedLink(), listeners, MAX_SAVED, read(), readSaved(), SavedJob, snapshot (+3 more)

### Community 57 - "types.ts"
Cohesion: 0.08
Nodes (30): CategoryRow, CoLink, Cooc, Count, CountryRow, GapSkill, Geo, Insight (+22 more)

### Community 58 - "market.py"
Cohesion: 0.24
Nodes (19): _attach_skills(), breakdown(), breakdowns(), companies(), company_profile(), crosstab(), job_detail(), jobs_by_ids() (+11 more)

### Community 59 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Review Focus, Roadmap Page Implementation Plan, Task 1: Pure roadmap helpers, Task 2: Roadmap query and endpoint, Task 3: Roadmap page

### Community 60 - "Store"
Cohesion: 0.09
Nodes (19): Any, Path, Read-only access to the DuckDB analytical store + a small result cache. The…, Used by tests to point the API at a different store., Allowed values of every low-cardinality filter (validated on input)., Thread-safe LRU keyed by (endpoint, normalized parameters)., reset_store(), ResultCache (+11 more)

### Community 61 - "main.tsx"
Cohesion: 0.10
Nodes (19): RouteErrorBoundary(), Builder, Compass, Employers, Explorer, fontReady, Geography, Home (+11 more)

### Community 62 - "Fresh data sources"
Cohesion: 0.40
Nodes (5): Checked and not used, Fresh data sources, Off by default, Rules for the dashboard, Sources used by default (no key)

### Community 63 - "Competitors and next features"
Cohesion: 0.40
Nodes (5): Competitors and next features, Proposed next features (need approval), Shipped in this round, The data gap to fix before anything else, What job seekers in Egypt and the Gulf use today

### Community 64 - "labels.py"
Cohesion: 0.22
Nodes (7): Human-readable labels, thresholds and small statistics helpers shared by the…, 95% Wilson score interval for a proportion k/n., salary_confidence(), wilson_interval(), Store, quality(), Data Quality & Methodology Center: everything is computed from the store…

### Community 65 - "map_merged_45k"
Cohesion: 0.18
Nodes (12): load_team_cleaned(), map_merged_45k(), _merged_observed_skills(), _merged_salary_is_estimate(), _num(), Path, Series, Original skills of the merged file. The team appended the skills they added at… (+4 more)

### Community 66 - "TeamSource"
Cohesion: 0.67
Nodes (3): NamedTuple, How one source of the team file maps to staging rows: the mapping function and…, TeamSource

### Community 67 - "filters.ts"
Cohesion: 0.17
Nodes (13): EMPTY_FILTERS, FilterKey, Filters, isFilterKey(), LIST_KEYS, ListKey, parseFilters(), SCALAR_KEYS (+5 more)

### Community 68 - "CompassDial.tsx"
Cohesion: 0.62
Nodes (5): at(), CompassDial(), dialAngle(), useCountUp(), usePrefersReducedMotion()

### Community 69 - "builder.py"
Cohesion: 0.23
Nodes (14): BuilderRequest, insights(), _metric_sql(), _pct(), BaseModel, Interactive Insight Builder + guided insights. The builder only combines…, Reject nonsensical combinations; return (code, text) warnings for legitimate-…, run() (+6 more)

### Community 72 - "unhandled"
Cohesion: 0.32
Nodes (8): cache_headers(), raw_rate_limit(), timing(), unhandled(), Exception, exception_handler, middleware, Request

### Community 73 - "hooks.ts"
Cohesion: 0.28
Nodes (8): AR_LABELS, getTheme(), listeners, PAGE_KEYS, setTheme(), Theme, useTheme(), Meta

### Community 74 - "vite.config.ts"
Cohesion: 0.40
Nodes (3): @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 75 - "vitest"
Cohesion: 0.21
Nodes (7): MAP, roadmapLinks(), skillAnchor(), contrast(), css, luminance(), vitest

### Community 77 - "TopBar"
Cohesion: 0.67
Nodes (4): TopBar(), setLang(), useLang(), LangScope()

### Community 79 - "@playwright/test"
Cohesion: 0.20
Nodes (4): out, runs, routes, @playwright/test

## Knowledge Gaps
- **344 isolated node(s):** `Quick start`, `Dashboard modules`, `Documentation`, `Repository layout`, `Setup` (+339 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 587 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `Skills.tsx`, `tv`, `filters.ts`, `Boundary`, `Geography.tsx`, `fmtInt`, `TopBar`, `Compare.tsx`, `Shell.tsx`, `main.tsx`, `format.ts`, `saved.ts`, `Employers.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `react` connect `Employers.tsx` to `Skills.tsx`, `tv`, `CompassDial.tsx`, `profile.ts`, `hooks.ts`, `Geography.tsx`, `fmtInt`, `Compare.tsx`, `t`, `Shell.tsx`, `package.json`, `echarts.ts`, `saved.ts`, `main.tsx`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `Store` connect `Store` to `roadmap.py`, `Filters`, `builder.py`, `compare.py`, `main.py`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `tv()` (e.g. with `JobRow()` and `list()`) actually correct?**
  _`tv()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Quick start`, `Dashboard modules`, `Documentation` to the rest of the system?**
  _344 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pipeline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.07585568917668825 - nodes in this community are weakly interconnected._
- **Should `test_clean_utils.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._