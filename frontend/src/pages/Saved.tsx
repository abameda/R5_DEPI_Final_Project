import clsx from "clsx";
import { Bookmark, Check, Copy, X } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { JobPanel, noCountry, noEmployer, withPanel } from "../components/JobDetail";
import { JobRow } from "../components/JobList";
import { Button, Callout, Empty, PageHeader, Pill } from "../components/ui";
import { useApi } from "../lib/api";
import { fmtDate } from "../lib/format";
import { useParam } from "../lib/hooks";
import { t, tv } from "../lib/i18n";
import { useSavedJobs, type SavedJob } from "../lib/saved";
import type { Job } from "../lib/types";

interface Lookup { rows: Job[]; missing: string[] }

/**
 * The postings the visitor saved in this browser. The stored copy draws the
 * list at once; one lookup request then refreshes every row (no per-job calls),
 * and postings a data rebuild removed are marked instead of failing.
 */
export default function Saved() {
  const { saved, remove } = useSavedJobs();
  const [selected, setSelected] = useParam("job", "");
  const close = useCallback(() => setSelected(null), [setSelected]);
  const ids = saved.map((s) => s.job_id);
  const q = useApi<Lookup>("/jobs/lookup", null, { ids }, ids.length > 0);
  const fresh = new Map(q.data?.rows.map((r) => [r.job_id, r]) ?? []);
  const missing = new Set(q.data?.missing ?? []);

  return (
    <>
      <PageHeader title={t("Saved jobs", "الوظائف المحفوظة")}
        description={t("Jobs you saved to come back to. They are kept in this browser only: clearing its data or using another device starts an empty list.",
          "وظائف حفظتها لتعود إليها. تبقى في هذا المتصفح فقط: مسح بياناته أو استخدام جهاز آخر يبدأ بقائمة فارغة.")}>
        {saved.length > 0 && <CopyList saved={saved} />}
      </PageHeader>
      {saved.length === 0 ? (
        <div className="rounded-xl border border-line bg-panel">
          <Empty icon={<Bookmark size={18} />} title={t("No saved jobs yet", "لا توجد وظائف محفوظة بعد")}
            hint={t("Select the bookmark on any job to keep it here for later.", "اختر علامة الحفظ على أي وظيفة لتبقى هنا لوقت لاحق.")}
            action={<Link to="/explorer" className="mt-2 inline-flex h-9 items-center rounded-lg bg-accent px-3.5 text-sm font-medium text-white no-underline hover:bg-accent-ink dark:text-[#0b0f17]">
              {t("Browse jobs", "تصفّح الوظائف")}</Link>} />
        </div>
      ) : (
        <div className={clsx("grid items-start gap-5", selected && withPanel)}>
          <div className="min-w-0 space-y-3">
            {q.error && !q.data && (
              <Callout tone="warn" title={t("Could not refresh the details", "تعذّر تحديث التفاصيل")}>
                {t("Showing what was stored when you saved each job. ", "نعرض ما حُفظ عند حفظ كل وظيفة. ")}
                <button type="button" onClick={() => q.refetch()} className="font-medium text-accent-ink hover:underline">{t("Try again", "إعادة المحاولة")}</button>
              </Callout>
            )}
            <div className="overflow-hidden rounded-xl border border-line bg-panel">
              <p className="border-b border-line px-5 py-3 text-sm text-ink-2" aria-live="polite">
                <strong className="tnum font-semibold text-ink">{saved.length}</strong> {t(saved.length === 1 ? "saved job" : "saved jobs", "وظيفة محفوظة")}
              </p>
              <ul className={clsx("divide-y divide-line transition-opacity", q.isFetching && "opacity-80")} aria-busy={q.isFetching}>
                {saved.map((s) => {
                  const j = fresh.get(s.job_id);
                  const action = <RemoveButton title={s.title} onRemove={() => { if (selected === s.job_id) close(); remove(s.job_id); }} />;
                  return j
                    ? <JobRow key={s.job_id} j={j} active={selected === s.job_id} onSelect={(id) => setSelected(id === selected ? null : id)} action={action} />
                    : <StoredRow key={s.job_id} s={s} gone={missing.has(s.job_id)} active={selected === s.job_id}
                        onSelect={() => setSelected(selected === s.job_id ? null : s.job_id)} action={action} />;
                })}
              </ul>
            </div>
          </div>
          {selected && <JobPanel id={selected} onClose={close} />}
        </div>
      )}
    </>
  );
}

/** A row drawn from the stored copy: while the lookup runs, or for a posting that left the dataset. */
function StoredRow({ s, gone, active, onSelect, action }: { s: SavedJob; gone: boolean; active: boolean; onSelect: () => void; action: ReactNode }) {
  const body = (<>
    <span className={clsx("block font-semibold", gone ? "text-ink-2" : "text-ink")} dir="auto">{s.title}</span>
    <span className="mt-0.5 block truncate text-sm text-ink-2">
      <bdi>{s.company ?? noEmployer()}</bdi> · <bdi dir="auto">{s.country ? tv(s.country) : noCountry()}</bdi>
    </span>
    <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-3">
      {gone && <Pill tone="warn">{t("No longer in the dataset", "لم تعد ضمن البيانات")}</Pill>}
      {s.saved_at && <span className="tnum">{t(`Saved ${fmtDate(s.saved_at.slice(0, 10))}`, `حُفظت ${fmtDate(s.saved_at.slice(0, 10))}`)}</span>}
    </span>
    {gone && <span className="mt-1.5 block text-xs text-ink-3">{t("The data was rebuilt and this posting was not in it. You can remove it from your list.",
      "أُعيد بناء البيانات ولم يكن هذا الإعلان ضمنها. يمكنك إزالته من قائمتك.")}</span>}
  </>);
  return (
    <li className={clsx("flex transition-colors", active ? "bg-accent-soft" : !gone && "hover:bg-panel-2/70")}>
      {gone
        ? <div className="min-w-0 flex-1 py-4 ps-5 pe-2">{body}</div>
        : <button type="button" onClick={onSelect} aria-expanded={active} className="min-w-0 flex-1 py-4 ps-5 pe-2 text-start">{body}</button>}
      <div className="shrink-0 pe-3 pt-3">{action}</div>
    </li>
  );
}

function RemoveButton({ title, onRemove }: { title: string; onRemove: () => void }) {
  return (
    <button type="button" onClick={onRemove} title={t("Remove from saved jobs", "إزالة من الوظائف المحفوظة")}
      aria-label={t(`Remove ${title} from saved jobs`, `إزالة ${title} من الوظائف المحفوظة`)}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm text-ink-3 transition-colors hover:bg-panel-2 hover:text-ink">
      <X size={16} aria-hidden /><span className="hidden sm:inline">{t("Remove", "إزالة")}</span>
    </button>
  );
}

/** Copies the list as plain text (title, employer, country and a link back to each job) to paste anywhere. */
function CopyList({ saved }: { saved: SavedJob[] }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (status === "idle") return;
    const id = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(id);
  }, [status]);
  const copy = async () => {
    const text = saved.map((s) => [s.title, s.company ?? noEmployer(), s.country ? tv(s.country) : noCountry(),
      `${location.origin}/explorer?job=${encodeURIComponent(s.job_id)}`].join(" — ")).join("\n");
    try { await navigator.clipboard.writeText(text); setStatus("copied"); } catch { setStatus("failed"); } // clipboard blocked
  };
  return (
    <Button onClick={copy}>
      {status === "copied" ? <Check size={15} className="text-good" aria-hidden /> : <Copy size={15} aria-hidden />}
      <span aria-live="polite">{status === "copied" ? t("Copied", "تم النسخ") : status === "failed" ? t("Could not copy", "تعذّر النسخ") : t("Copy list", "نسخ القائمة")}</span>
    </Button>
  );
}
