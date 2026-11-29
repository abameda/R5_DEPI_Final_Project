import clsx from "clsx";
import { Bookmark } from "lucide-react";
import { t } from "../lib/i18n";
import { MAX_SAVED, useSavedJobs } from "../lib/saved";
import type { Job } from "../lib/types";

/**
 * Save / unsave a posting for later (kept in this browser). A toggle button:
 * the name stays the same and aria-pressed (a filled bookmark) carries the state.
 * `labeled` shows the word next to the icon (the detail panel); rows show the icon only.
 */
export function SaveToggle({ job, labeled = false }: { job: Pick<Job, "job_id" | "title" | "company" | "country">; labeled?: boolean }) {
  const { isSaved, save, remove, full } = useSavedJobs();
  const on = isSaved(job.job_id);
  const blocked = !on && full;
  const tip = on ? t("Saved. Select to remove it from your saved jobs", "محفوظة. اختر لإزالتها من وظائفك المحفوظة")
    : blocked ? t(`Your saved list is full (${MAX_SAVED}). Remove one to save more.`, `قائمة المحفوظات ممتلئة (${MAX_SAVED}). أزِل وظيفة لتحفظ غيرها.`)
    : t("Save for later (kept in this browser)", "احفظها لوقت لاحق (تبقى في هذا المتصفح)");
  return (
    <button type="button" aria-pressed={on} disabled={blocked} title={tip}
      aria-label={labeled ? undefined : t(`Save ${job.title}`, `حفظ ${job.title}`)}
      onClick={() => (on ? remove(job.job_id) : save(job))}
      className={clsx("inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        labeled ? "h-9 border px-3" : "size-9",
        on ? "text-accent-ink" : "text-ink-3 hover:text-ink",
        labeled ? (on ? "border-accent-line bg-accent-soft" : "border-line-strong bg-panel hover:bg-panel-2") : (on ? "hover:bg-accent-soft" : "hover:bg-panel-2"))}>
      <Bookmark size={labeled ? 16 : 18} aria-hidden fill={on ? "currentColor" : "none"} />
      {labeled && <span>{t("Save", "حفظ")}</span>}
    </button>
  );
}
