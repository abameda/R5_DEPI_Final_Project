import { expect, test } from "vitest";
import { MAX_SAVED, readSaved, toSaved } from "./saved";

test("a saved job keeps what the list needs to draw at once", () => {
  const s = toSaved({ job_id: "j1", title: "Data Analyst", company: null, country: "Egypt" }, new Date("2026-11-29T10:00:00Z"));
  expect(s).toEqual({ job_id: "j1", title: "Data Analyst", company: null, country: "Egypt", saved_at: "2026-11-29T10:00:00.000Z" });
  expect(readSaved(JSON.stringify([s]))).toEqual([s]);
});

test("a corrupted or tampered list falls back safely", () => {
  expect(readSaved(null)).toEqual([]);
  expect(readSaved("{not json")).toEqual([]);
  expect(readSaved('{"job_id":"j1"}')).toEqual([]);
  const list = readSaved(JSON.stringify([{ job_id: "a" }, { job_id: 7 }, { job_id: "x".repeat(41) }, { job_id: "a", title: "dupe" }, null]));
  expect(list).toEqual([{ job_id: "a", title: "a", company: null, country: null, saved_at: "" }]);
});

test("the list never grows past one page of postings", () => {
  const many = Array.from({ length: MAX_SAVED + 5 }, (_, i) => ({ job_id: `j${i}`, title: "T" }));
  expect(readSaved(JSON.stringify(many))).toHaveLength(MAX_SAVED);
});
