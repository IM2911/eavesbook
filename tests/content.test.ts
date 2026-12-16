import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIDES, getGuide } from "@/content/guides";
import { CALENDAR_TASKS, MONTHLY_TASKS, SEASONS, TASKS, seasonalTasks, tasksForMonth } from "@/content/tasks";
import { shiftMonth, sourceMonth } from "@/lib/months";

describe("months", () => {
  it("leaves the north alone", () => {
    for (let m = 1; m <= 12; m++) expect(shiftMonth(m, "north")).toBe(m);
  });
  it("moves southern jobs six months", () => {
    expect(shiftMonth(1, "south")).toBe(7);
    expect(shiftMonth(7, "south")).toBe(1);
    expect(shiftMonth(12, "south")).toBe(6);
    expect(shiftMonth(6, "south")).toBe(12);
  });
  it("round-trips", () => {
    for (let m = 1; m <= 12; m++) expect(shiftMonth(sourceMonth(m, "south"), "south")).toBe(m);
  });
  it("rejects bad months", () => {
    expect(() => shiftMonth(0, "north")).toThrow(RangeError);
    expect(() => shiftMonth(13, "south")).toThrow(RangeError);
    expect(() => shiftMonth(1.5, "north")).toThrow(RangeError);
  });
});

describe("tasks", () => {
  it("has unique ids", () => {
    expect(new Set(TASKS.map((t) => t.id)).size).toBe(TASKS.length);
  });
  it("puts every month in range and every month has jobs", () => {
    for (const t of TASKS) for (const m of t.months) expect(m >= 1 && m <= 12).toBe(true);
    for (let m = 1; m <= 12; m++) expect(tasksForMonth(m).length).toBeGreaterThanOrEqual(MONTHLY_TASKS.length);
  });
  it("links every job to a real guide and an https source", () => {
    for (const t of TASKS) {
      if (t.guide) expect(getGuide(t.guide), `${t.id} -> ${t.guide}`).toBeDefined();
      expect(t.source.url.startsWith("https://")).toBe(true);
    }
  });
  it("gives every season its own jobs and covers all twelve months once", () => {
    for (const s of SEASONS) expect(seasonalTasks(s).length).toBeGreaterThan(0);
    expect(SEASONS.flatMap((s) => s.months).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });
  it("matches the job count printed on the home page", () => {
    const html = readFileSync("public/index.html", "utf8");
    expect(html).toContain(`${TASKS.length} jobs`);
    expect(CALENDAR_TASKS.length).toBe(TASKS.length - 1);
  });
});

describe("guides", () => {
  it("have unique slugs, sources and at least four sections", () => {
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
    for (const g of GUIDES) {
      expect(g.sources.length, g.slug).toBeGreaterThan(0);
      expect(g.sections.length, g.slug).toBeGreaterThanOrEqual(4);
    }
  });
  it("are each linked from at least one job", () => {
    for (const g of GUIDES) expect(TASKS.some((t) => t.guide === g.slug), g.slug).toBe(true);
  });
});
