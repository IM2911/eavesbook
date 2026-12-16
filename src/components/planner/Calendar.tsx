"use client";

import { useEffect, useState } from "react";
import { CALENDAR_TASKS, type Task } from "@/content/tasks";
import { MONTH_NAMES, shiftMonth, type Hemisphere } from "@/lib/months";
import { isHemisphere, isStringArray, useStored } from "./storage";
import { TaskRow } from "./TaskRow";

function jobsFor(month: number, hemisphere: Hemisphere): Task[] {
  return CALENDAR_TASKS.filter((t) => t.months.some((m) => shiftMonth(m, hemisphere) === month));
}

/**
 * The whole year on one page: every month with its jobs, ticks kept per year in the browser.
 * The static HTML is the Northern Hemisphere year with no ticks; the browser adds the rest.
 */
export function Calendar() {
  const [hemisphere, setHemisphere, hemiReady] = useStored<Hemisphere>("hemisphere", "north", isHemisphere);
  const [year, setYear] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const d = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's own date, known only in the browser
    setYear(d.getFullYear());
    setNow(d.getMonth() + 1);
  }, []);
  const [ticks, setTicks, ticksReady] = useStored<string[]>(`calendar:${year ?? "pending"}`, [], isStringArray);
  const ready = hemiReady && ticksReady && year !== null;

  const toggle = (key: string) => setTicks(ticks.includes(key) ? ticks.filter((k) => k !== key) : [...ticks, key]);
  const total = MONTH_NAMES.reduce((n, _, i) => n + jobsFor(i + 1, hemisphere).length, 0);

  return (
    <div>
      <div className="no-print flex flex-col gap-5 border-y border-line py-5 md:flex-row md:items-center md:justify-between">
        <fieldset className="flex flex-wrap items-center gap-3">
          <legend className="sr-only">Hemisphere</legend>
          <span className="text-[15px] font-medium">Where is the house?</span>
          {(["north", "south"] as const).map((h) => (
            <label key={h} className={`flex h-11 cursor-pointer items-center gap-2 rounded-sm border px-4 text-[15px] ${hemisphere === h ? "border-ink bg-ink text-canvas" : "border-line-strong"}`}>
              <input type="radio" name="hemisphere" value={h} checked={hemisphere === h} onChange={() => setHemisphere(h)} className="sr-only" />
              {h === "north" ? "Northern Hemisphere" : "Southern Hemisphere"}
            </label>
          ))}
        </fieldset>
        <p className="text-[15px] text-ink-muted" aria-live="polite">
          {ready ? `${ticks.length} of ${total} done in ${year}` : " "}
          {now !== null && (
            <>
              {" · "}
              <a href={`#month-${now}`} className="link text-ink">
                Jump to {MONTH_NAMES[now - 1]}
              </a>
            </>
          )}
        </p>
      </div>

      <nav aria-label="Months" className="no-print mt-6 flex flex-wrap gap-1">
        {MONTH_NAMES.map((name, i) => (
          <a key={name} href={`#month-${i + 1}`} className={`flex h-11 min-w-11 items-center justify-center rounded-sm px-3 text-[14px] font-medium hover:bg-surface ${now === i + 1 ? "bg-surface underline underline-offset-4" : ""}`}>
            {name.slice(0, 3)}
          </a>
        ))}
      </nav>

      <ol className="mt-10 grid gap-x-12 gap-y-14 lg:grid-cols-2">
        {MONTH_NAMES.map((name, i) => {
          const month = i + 1;
          const jobs = jobsFor(month, hemisphere);
          const done = jobs.filter((t) => ticks.includes(`${month}-${t.id}`)).length;
          return (
            <li key={name} id={`month-${month}`} className="scroll-mt-28">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[32px]">
                  {name}
                  {now === month && <span className="ml-3 align-middle text-[13px] font-medium tracking-normal text-ink-muted">This month</span>}
                </h2>
                <span className="text-[14px] text-ink-muted">{ready ? `${done} of ${jobs.length}` : `${jobs.length} jobs`}</span>
              </div>
              <ul className="mt-4 border-b border-line">
                {jobs.map((t) => {
                  const key = `${month}-${t.id}`;
                  return <TaskRow key={key} id={`cal-${key}`} task={t} checked={ticks.includes(key)} ready={ready} onToggle={() => toggle(key)} />;
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
