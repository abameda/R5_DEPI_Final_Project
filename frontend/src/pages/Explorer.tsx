import clsx from "clsx";
import { ChevronLeft, ChevronRight, Route } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { JobPanel, withPanel } from "../components/JobDetail";
import { JobList } from "../components/JobList";
import { SaveToggle } from "../components/SaveJob";
import { Button, Empty, ErrorState, Loading, PageHeader, Select } from "../components/ui";
import { useApi } from "../lib/api";
import { fmtInt } from "../lib/format";
import { useFilters, useParam, useUpdateParams } from "../lib/hooks";
import { t } from "../lib/i18n";
import { useProfile } from "../lib/profile";
import type { JobPage } from "../lib/types";

const sorts = () => [
  { value: "newest", label: t("Newest first", "الأحدث أولًا") }, { value: "oldest", label: t("Oldest first", "الأقدم أولًا") },
  { value: "salary_high", label: t("Highest advertised salary", "أعلى راتب معلن") }, { value: "salary_low", label: t("Lowest advertised salary", "أدنى راتب معلن") },
  { value: "most_listed", label: t("Listed on most boards", "الأكثر إدراجًا في المواقع") }, { value: "title", label: t("Title A–Z", "المسمى أبجديًا") },
  { value: "company", label: t("Employer A–Z", "جهة التوظيف أبجديًا") },
];
const PAGE_SIZE = 25;

export default function Explorer() {
  const { filters, reset } = useFilters();
  const { profile } = useProfile();
  const [sort] = useParam("sort", "newest");
  const update = useUpdateParams();
  const [pageStr, setPage] = useParam("page", "1");
  const [selected, setSelected] = useParam("job", "");
  // never request beyond the browsable window (the API serves the first 10,000 results)
  const page = Math.min(Math.max(1, Number.parseInt(pageStr, 10) || 1), Math.floor(10_000 / PAGE_SIZE) + 1);
  const q = useApi<JobPage>("/jobs", filters, { page, page_size: PAGE_SIZE, sort });
  const pages = q.data ? Math.max(1, Math.ceil(q.data.total / PAGE_SIZE)) : 1;
  const maxPage = Math.min(pages, Math.floor(10_000 / PAGE_SIZE) + 1);
  const top = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setSelected(null), [setSelected]);
  // a shared link or a narrower filter can point past the last page
  useEffect(() => {
    if (q.data && !q.isFetching && page > maxPage) update({ page: maxPage > 1 ? String(maxPage) : null });
  }, [q.data, q.isFetching, page, maxPage, update]);
  // page turns bring the list back into view; the first render keeps the page header on screen
  const shownPage = useRef(page);
  useEffect(() => {
    if (shownPage.current === page) return;
    shownPage.current = page;
    top.current?.scrollIntoView({ block: "start" });
  }, [page]);
  // demand weights for the row strips: how often the postings in this selection ask for each skill
  const demand = useApi<{ rows: { skill: string; share: number | null }[] }>("/skills/top", filters, { limit: 100 });
  const weight = new Map(demand.data?.rows.map((r) => [r.skill, r.share]) ?? []);

  return (
    <>
      <PageHeader title={t("Jobs", "الوظائف")}
        description={t("Search and filter unique postings. Select a job to see how your skills match it.",
          "ابحث في الإعلانات الفريدة وصفِّها. اختر وظيفة لترى مدى توافق مهاراتك معها.")}>
        <Select label={t("Sort", "الترتيب")} value={sort} onChange={(v) => update({ sort: v === "newest" ? null : v, page: null })} options={sorts()} />
      </PageHeader>
      {!profile.skills.length && (
        <Link to="/compass" className="mb-4 flex items-center gap-3 rounded-xl border border-accent-line/70 bg-info-soft px-4 py-3 text-sm text-ink no-underline hover:border-accent">
          <Route size={18} className="shrink-0 text-accent" />
          <span><span className="font-medium">{t("Add your skills to see how each job matches.", "أضف مهاراتك لترى مدى توافق كل وظيفة معك.")}</span>{" "}
            <span className="text-ink-2">{t("It takes a minute and stays in this browser.", "يستغرق ذلك دقيقة ويبقى في هذا المتصفح.")}</span></span>
          <ChevronRight size={16} className="ms-auto shrink-0 text-ink-3 rtl:rotate-180" />
        </Link>
      )}
      <div ref={top} className={clsx("grid scroll-mt-[calc(var(--filters-h,0px)+1rem)] items-start gap-5", selected && withPanel)}>
        <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-panel">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3 text-sm" aria-live="polite">
            <span className="text-ink-2">
              {q.data
                ? <><strong className="tnum font-semibold text-ink">{fmtInt(q.data.total)}</strong> {t("jobs", "وظيفة")}</>
                : t("Loading…", "جارٍ التحميل…")}
            </span>
            {sort.startsWith("salary") && <span className="text-xs text-ink-3">{t("Postings with an advertised salary are listed first.", "تظهر الإعلانات ذات الراتب المعلن أولًا.")}</span>}
          </div>
          {q.error && !q.data ? <div className="p-4"><ErrorState error={q.error} retry={() => q.refetch()} /></div>
            : !q.data ? <div className="p-4"><Loading h={480} /></div>
            : q.data.total === 0 ? <Empty title={t("No jobs match these filters", "لا توجد وظائف تطابق هذه الفلاتر")}
                action={<Button onClick={reset}>{t("Clear all filters", "مسح كل الفلاتر")}</Button>} />
            : (
              <div className={clsx("transition-opacity", q.isFetching && "opacity-60")} aria-busy={q.isFetching}>
                <JobList rows={q.data.rows} weight={weight} selected={selected} onSelect={(id) => setSelected(id === selected ? null : id)}
                  action={(j) => <SaveToggle job={j} />} />
                <Pager page={page} maxPage={maxPage} pages={pages} onPage={(p) => setPage(String(p))} />
              </div>
            )}
        </div>
        {selected && <JobPanel id={selected} onClose={close} />}
      </div>
    </>
  );
}

function Pager({ page, maxPage, pages, onPage }: { page: number; maxPage: number; pages: number; onPage: (p: number) => void }) {
  return (
    <nav aria-label={t("Pagination", "التنقل بين الصفحات")} className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-sm">
      <Button variant="ghost" disabled={page <= 1} onClick={() => onPage(page - 1)}><ChevronLeft size={15} className="rtl:rotate-180" /> {t("Previous", "السابق")}</Button>
      {pages > maxPage && page >= maxPage
        ? <span className="text-xs text-ink-3">{t("Only the first 10,000 results are browsable. Narrow the filters to see the rest.", "يمكن تصفح أول 10,000 نتيجة فقط. ضيّق عوامل التصفية لرؤية الباقي.")}</span>
        : <span className="tnum text-ink-3">{t(`Page ${fmtInt(page)} of ${fmtInt(pages)}`, `الصفحة ${fmtInt(page)} من ${fmtInt(pages)}`)}</span>}
      <Button variant="ghost" disabled={page >= maxPage} onClick={() => onPage(page + 1)}>{t("Next", "التالي")} <ChevronRight size={15} className="rtl:rotate-180" /></Button>
    </nav>
  );
}
