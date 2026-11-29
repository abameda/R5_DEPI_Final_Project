import { useCallback, useSyncExternalStore } from "react";
import type { Job } from "./types";

/**
 * A posting the visitor saved for later. Like the profile it lives only in this
 * browser (no accounts exist). It keeps enough to draw the list at once; the
 * Saved jobs page then refreshes the details from the API in one request.
 */
export interface SavedJob { job_id: string; title: string; company: string | null; country: string | null; saved_at: string }

/** One page of postings: the whole list refreshes in a single /api/jobs/lookup call. */
export const MAX_SAVED = 50;
const KEY = "jmi-saved";
const listeners = new Set<() => void>();

const str = (v: unknown, max: number) => (typeof v === "string" && v.length > 0 ? v.slice(0, max) : null);

/** Parses the stored list; malformed entries are dropped, duplicates keep their first (newest) copy. */
export function readSaved(raw: string | null): SavedJob[] {
  if (!raw) return [];
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    const seen = new Set<string>();
    const out: SavedJob[] = [];
    for (const x of list) {
      const id = x?.job_id;
      if (typeof id !== "string" || !id || id.length > 40 || seen.has(id)) continue; // the API's id limit
      seen.add(id);
      out.push({ job_id: id, title: str(x.title, 300) ?? id, company: str(x.company, 200), country: str(x.country, 80),
        saved_at: str(x.saved_at, 40) ?? "" });
    }
    return out.slice(0, MAX_SAVED);
  } catch { return []; } // a stale or corrupted value
}

function read(): SavedJob[] {
  try { return readSaved(localStorage.getItem(KEY)); } catch { return []; } // storage may be blocked
}

let snapshot = read();

function write(next: SavedJob[]) {
  snapshot = next;
  try { localStorage.setItem(KEY, JSON.stringify(snapshot)); } catch { /* storage may be blocked: keep it for this visit */ }
  listeners.forEach((l) => l());
}

// another tab saved or removed a job: follow it
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY && e.key !== null) return;
    snapshot = read();
    listeners.forEach((l) => l());
  });
}

/** The entry to store for a posting; newest saves go first. */
export function toSaved(j: Pick<Job, "job_id" | "title" | "company" | "country">, now = new Date()): SavedJob {
  return { job_id: j.job_id, title: j.title, company: j.company, country: j.country, saved_at: now.toISOString() };
}

export function useSavedJobs() {
  const saved = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, () => snapshot);
  const isSaved = useCallback((id: string) => saved.some((s) => s.job_id === id), [saved]);
  /** Saves a posting; false when the list is already full. */
  const save = useCallback((j: Pick<Job, "job_id" | "title" | "company" | "country">) => {
    if (snapshot.some((s) => s.job_id === j.job_id)) return true;
    if (snapshot.length >= MAX_SAVED) return false;
    write([toSaved(j), ...snapshot]);
    return true;
  }, []);
  const remove = useCallback((id: string) => write(snapshot.filter((s) => s.job_id !== id)), []);
  return { saved, full: saved.length >= MAX_SAVED, isSaved, save, remove };
}
