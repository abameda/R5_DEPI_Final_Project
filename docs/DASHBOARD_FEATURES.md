# Dashboard features and navigation

The left rail groups twelve modules by what the visitor is doing. The filter bar above
every filter-aware page defines the population; the line under it always states how many
unique postings are in view, their collection mix and how skills are being counted.

| Group | Module | Route | Answers |
|---|---|---|---|
| Explore | Overview | `/` | How big is the selection, which roles/skills/places/pay dominate it? |
| | Job explorer | `/explorer` | Which postings match, and what does each one ask for? |
| | Geography | `/geography` | Where are the postings, how remote-friendly and how well paid is each market? |
| | Employers | `/employers` | Who posts these jobs, where and asking for what? |
| Analyze | Skills | `/skills` | What is requested, by whom, and which skills travel together? |
| | Salaries | `/salary` | What pay is actually advertised, and how does it vary? |
| | Time & cohorts | `/trends` | How did demand move within 2023, and how do the two collections differ? |
| | Compare markets | `/compare` | How do two segments differ, normalized and with warnings? |
| Plan | Your compass | `/compass` | How do my skills match a role, what should I learn next, and what does it pay where I want to work? |
| | Saved jobs | `/saved` | Which postings did I keep to come back to, and are they still in the data? |
| | Guided insights | `/insights` | What stands out in this selection, in plain sentences? |
| | Insight builder | `/builder` | Let me build my own aggregate view and export it |
| Trust | Data & methodology | `/quality` | How was this built and what can it not tell me? |

## Global exploration

* **Filters**: market, country (grouped Arab League / other), role, seniority, skills
  (server-side search, must have all), collection, source; "More": region, employment
  type, work mode, employer (server-side search), posting date range, advertised-salary
  only. Keyword search on title and employer (debounced).
* **Provenance switch**: "All skills" vs "Written in posting" — applies to every skill
  count, share, filter and denominator.
* **Applied-filter chips** with remove buttons and "Reset filters".
* **URL state**: every filter and page-local choice (tab, sort, page, selected posting,
  skill profile, comparison segments) is in the URL — links are shareable and the back
  button works. Filters survive moving between modules; page counters reset when filters change.
* **Drilldowns**: bars, lattice cells, map countries, heatmap cells and table rows open the
  matching postings (the drilled facet is narrowed to the clicked value; skills are added).
* **Every chart panel**: title, population/denominator line, "how this is calculated" popover
  where relevant, a table view, PNG download of the chart and CSV download of the aggregate.
* **States**: skeletons while loading, previous result dimmed while refetching, error with
  retry, empty state with a recovery hint, small-sample flags, a route-level error boundary.
* **Themes**: light and dark, each designed (not inverted); remembers the choice; follows
  the OS by default. Reduced motion respected (CSS and charts).
* **Languages**: English and Arabic, switched from the rail footer; remembers the choice and
  follows the browser language by default. Arabic lays the whole interface out right-to-left
  and mirrors every chart (value axes run from the right, category labels sit on the right).
  Interface text and categorical values (roles, seniority, countries, skill categories,
  sources) are translated; skill names, job titles and employers are shown as written.
  Numbers keep Latin digits. Strings live inline as `t("English", "العربية")` pairs
  (`frontend/src/lib/i18n.ts`); data values go through `tv()`.
* **Responsive**: rail becomes a menu, facets fold behind "Filters" on phones, tables become
  lists, the lattice scrolls sideways with sticky row labels.

## Modules

### Overview
KPI strip (unique postings vs listings before de-duplication, countries, named employers,
distinct skills and coverage, advertised salaries vs benchmarks kept apart, posting-date
span; changed figures keep a dot after a filter edit) · one-line sample caveat · postings by
role · most requested skills (written vs team-added) · **the lattice** (10 largest roles ×
16 most requested skills; aperture area = share; keyboard grid; click to drill) · top
countries, market type, work mode, seniority, employment type · advertised salary histogram ·
postings per month as two small multiples (one per collection) · skill categories · sources.

### Job explorer
Server-side search, every filter, seven sorts (newest, oldest, highest/lowest advertised
salary, listed on most boards, title, employer), 25 per page (first 10,000 results
browsable), result count. Each row: title, employer (job boards flagged), location, market
and work mode, role, seniority, employment type, advertised salary (benchmarks labelled),
date, source, first skills (written = filled chip, added = dashed). Detail panel (`?job=`):
all attributes, salary as stated and annualized, skill provenance counts, description
(RTL-aware), sources the posting was found on, original link. A bookmark on every row and a
**Save** button in the detail panel keep the posting in *Saved jobs* (below).

### Saved jobs (`/saved`)
Postings the visitor saved, kept **in this browser only** (`localStorage` key `jmi-saved`,
the same no-accounts pattern as the compass profile in `frontend/src/lib/profile.ts`;
store and hook in `frontend/src/lib/saved.ts`). Each entry stores the id, title, employer,
country and save date, so the list draws at once; the page then refreshes every row with
**one** request, `GET /api/jobs/lookup?ids=…` (at most 50 ids, the page-size cap; rate
limited and never cached on the CDN like every `/api/jobs*` call), so saved jobs are never
fetched one by one. A posting a data rebuild removed comes back in the response's `missing`
list and shows as "No longer in the dataset" with a Remove button instead of an error. The
list holds up to 50 postings (the save button says when it is full), is newest first, follows
other tabs, and can be copied as plain text (title — employer — country — link). The save
control is a toggle button (`aria-pressed`, a filled bookmark when saved, a tooltip). The top
bar's bookmark shows how many are saved; the menu lists *Saved jobs* under "You" with the count.

### Skills intelligence
*Demand*: top 30 skills with written/added split, category filter, technical vs soft-skill
toggle, skill categories, soft skills and languages. *By segment*: the lattice for role,
market, seniority, country, region, employment type or collection. *Pairings*: heatmap of
lift / P(column|row) / Jaccard for the 18 top skills, force network of strong pairs, pairs
table. *Skill profile* (`?view=`): share and provenance, share by role / country / seniority,
most paired skills with lift, top employers, advertised pay with vs without the skill (with
an association-not-causation note), monthly share within 2023.

### Salary lab
Advertised / benchmark / team-estimate switch (the benchmark and team-estimate views each carry a
warning banner; job cards and the posting detail label team estimates too); period filter
(year / month / hour as stated); coverage KPIs; boxplots (P10–P90 whiskers, n labels,
dashed = low confidence, groups < 10 hidden and counted) by role, country, seniority,
employment type, work mode, market, top skills, employer or source; distribution;
original currencies; coverage by source; stated periods. Method callout explains
annualization and fixed exchange rates.

### Geography
Choropleth (postings on a log scale, remote share, or median advertised pay with n ≥ 10;
hatched = < 30 postings); concentration KPIs (top-3 share, HHI); sortable country table;
Arab League breakdown; role mix in the 15 largest countries; the "Sudan" correction note.

### Employers
Directory (search, sort by postings / pay / share stating pay / recency / name, job boards
and hidden employers excluded by default, unique postings vs listings, "States pay" column).
Profile (`?name=`): KPIs, a **report card** (what its postings state: pay, skills, seniority,
work mode, each against the market with a 95% interval), most advertised titles, countries,
seniority, requested skills, link to its postings; warning when the name is a job board.

### Time & cohorts
Cohort cards; monthly skill-share lines within the 2023 archive (add up to six skills);
Jan–Jun vs Jul–Dec 2023 change in percentage points; 2024–26 postings by month with
"used for trends" flags; top skills of each collection side by side; explicit statement of
what is not shown (cross-cohort growth, forecasts).

### Compare markets
Two segment editors (market, country, role, seniority, work mode, collection, a required
skill) and presets (Egypt vs United States, Arab vs International, data analyst vs data
scientist, Python vs SQL, Junior vs Senior, Remote vs On-site, 2023 archive vs 2024–26).
Warnings first (too few postings, small or mixed-currency salaries, different collections,
different sources, different skill counting); side-by-side metrics with differences; skill
dumbbell chart with gaps in pp and "mainly in A/B"; role and seniority mix.

### Your compass (`/compass`; `/career` redirects with its query string)
The visitor's role, skills and **where they'd work** (Egypt, Arab countries, Remote,
International or Anywhere, saved in the browser profile; shareable as
`/compass?target=&have=&where=`). It shows:

* the **Global Skill Match** dial (share-weighted coverage of the top 15 skills over every
  posting for the role, wherever it is), with its sample size, posting dates, the share
  from the 2023 archive, an *All postings / Recent (2024–26)* switch, and the note that it is
  not specific to Egypt or the chosen place;
* **what to learn next** as chips, each with "I have this" and a link to that step on the
  Roadmap;
* **where your pay lands**: advertised pay for the role in the chosen place (p10–p90 band,
  middle half, median, per year and per month), naming the leading country and flagging
  low confidence. When the place has too few salaries, it says so and offers the next wider
  place as a button. It never widens on its own;
* **jobs that fit you best** in the chosen place (the same widening rule), adjacent roles,
  **where to search** for the role in that place, every requested skill (Advanced), and links
  to the evidence (Skills, Salaries, Locations) opened on the role and place.

Home starts the same journey in three steps (role, skills, place) beside a small dial, with
live counts of postings, countries and skills and the date of the newest posting. Skills,
Salaries and Locations open with a finding sentence and its sample size ("Key findings").

### Guided insights
Template sentences computed from the same queries as the charts, each with n, denominator,
filters, provenance mode and an "Investigate" link to the module that shows the evidence.

### Insight builder
Group by (role, country, region, market, seniority, employment type, work mode, source,
collection, language, posting month/year, employer, skill, skill category), optional split,
measure (postings, share, employers, median advertised salary, salary coverage, remote
share, average skills); invalid combinations are disabled with the reason; warnings for
time axes across collections, salary medians and team-added skills; bar/line/table views;
server-side CSV export of the aggregate.

### Data & methodology
Pipeline stage counts, de-duplication method, collections, per-source raw → kept rows,
dates, advertised vs benchmark salaries, share of skills written in posting, missing-field
heat table, skill provenance and taxonomy sources, salary provenance, the Sudan correction
before/after, metric definitions, and what the data can and cannot show.
