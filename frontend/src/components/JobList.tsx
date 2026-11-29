import clsx from "clsx";
import type { ReactNode } from "react";
import { fmtDate, fmtUsdFull } from "../lib/format";
import { t, tv } from "../lib/i18n";
import { haveSet, useProfile } from "../lib/profile";
import type { Job, SkillChip } from "../lib/types";
import { CoverageStrip } from "./Coverage";
import { noCountry, noEmployer } from "./JobDetail";

/**
 * Posting rows: selecting one opens its details; `action` adds a control at the
 * row's end (save, remove), kept outside the row button so it is not nested in it.
 */
export function JobList({ rows, weight, selected, onSelect, action }: {
  rows: Job[]; weight?: Map<string, number | null>; selected: string; onSelect: (id: string) => void; action?: (j: Job) => ReactNode;
}) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((j) => <JobRow key={j.job_id} j={j} weight={weight} active={selected === j.job_id} onSelect={onSelect} action={action?.(j)} />)}
    </ul>
  );
}

export function JobRow({ j, weight, active, onSelect, action }: {
  j: Job; weight?: Map<string, number | null>; active: boolean; onSelect: (id: string) => void; action?: ReactNode;
}) {
  const { profile } = useProfile();
  const has = haveSet(profile.skills);
  const listed = j.skill_list.length;
  const matched = j.skill_list.filter((s) => has(s.skill)).length;
  return (
    <li className={clsx("flex transition-colors", active ? "bg-accent-soft" : "hover:bg-panel-2/70")}>
      <button type="button" onClick={() => onSelect(j.job_id)} aria-expanded={active}
        className={clsx("grid min-w-0 flex-1 gap-x-6 gap-y-2 py-4 ps-5 text-start md:grid-cols-[minmax(0,1fr)_11rem]", action ? "pe-2" : "pe-5")}>
        <span className="min-w-0">
          <span className={clsx("block font-semibold", active ? "text-accent-ink" : "text-ink")} dir="auto">{j.title}</span>
          <span className="mt-0.5 block truncate text-sm text-ink-2">
            <bdi>{j.company ?? noEmployer()}</bdi> · <bdi dir="auto">{j.city ? `${j.city}${t(", ", "، ")}` : ""}{j.country ? tv(j.country) : noCountry()}</bdi>
          </span>
          <span className="mt-1 block text-xs text-ink-3">{[j.role_category, j.seniority, j.work_mode].filter((x) => x && x !== "Not specified" && x !== "Unknown").map(tv).join(" · ")}</span>
          <SkillChips skills={j.skill_list} max={7} have={profile.skills.length ? has : undefined} />
        </span>
        <span className="flex flex-row flex-wrap items-center gap-x-4 gap-y-1.5 md:flex-col md:items-end md:justify-start">
          <Salary j={j} />
          <span className="tnum text-xs text-ink-3">{fmtDate(j.posted_date)}</span>
          {profile.skills.length > 0 && listed > 0 && (
            <span className="flex w-full max-w-40 flex-col gap-1 md:items-end">
              <span className="tnum text-xs font-medium text-ink-2">{t(`${matched} of ${listed} skills`, `${matched} من ${listed} مهارات`)}</span>
              <CoverageStrip size="sm" label={t(`You have ${matched} of ${listed} listed skills`, `لديك ${matched} من ${listed} مهارات مذكورة`)}
                items={j.skill_list.map((s) => ({ skill: s.skill, weight: weight?.get(s.skill) ?? null, have: has(s.skill) }))} />
            </span>
          )}
        </span>
      </button>
      {action && <div className="shrink-0 pe-3 pt-3">{action}</div>}
    </li>
  );
}

function Salary({ j }: { j: Job }) {
  if (j.salary_kind === "advertised") {
    return <span className="tnum text-sm font-semibold text-ink">{fmtUsdFull(j.salary_usd_annual)}<span className="ms-1 text-xs font-normal text-ink-3">{t("/yr", "/سنة")}</span></span>;
  }
  if (j.salary_kind === "benchmark") {
    return <span className="tnum text-sm text-ink-3" title={t("Market benchmark attached by the team, not the posting's pay", "قيمة مرجعية للسوق أرفقها الفريق، وليست راتب الإعلان")}>
      {fmtUsdFull(j.salary_usd_annual)} <span className="text-xs">{t("benchmark", "مرجعي")}</span></span>;
  }
  return <span className="text-xs text-ink-3">{t("Salary not stated", "الراتب غير مذكور")}</span>;
}

export function SkillChips({ skills, max, have }: { skills: SkillChip[]; max?: number; have?: (s: string) => boolean }) {
  if (!skills.length) return null;
  const shown = max ? skills.slice(0, max) : skills;
  return (
    <span className="mt-2.5 flex flex-wrap gap-1.5">
      {shown.map((s) => {
        const mine = have?.(s.skill);
        return (
          <span key={s.skill} title={s.observed ? t(`${s.skill} — written in the posting data`, `${s.skill} — مذكورة في بيانات الإعلان`) : t(`${s.skill} — added by the team after collection`, `${s.skill} — أضافها الفريق بعد الجمع`)}
            className={clsx("rounded-md px-1.5 py-0.5 text-xs",
              mine ? "bg-good-soft font-medium text-good" : s.observed ? "bg-panel-2 text-ink-2" : "border border-dashed border-line-strong text-ink-3")}>
            {s.skill}{!s.observed && <span className="sr-only">{t(" (added by team)", " (أضافها الفريق)")}</span>}{mine && <span className="sr-only">{t(" (you have it)", " (لديك)")}</span>}
          </span>
        );
      })}
      {max && skills.length > max && <span className="px-1 py-0.5 text-xs text-ink-3">+{skills.length - max}</span>}
    </span>
  );
}
