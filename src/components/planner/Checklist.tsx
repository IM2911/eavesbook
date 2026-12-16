"use client";

import type { Task } from "@/content/tasks";
import { isStringArray, useStored } from "./storage";
import { TaskRow } from "./TaskRow";

/** A printable list of jobs with ticks kept in the browser under the list's own key. */
export function Checklist({ storageKey, groups }: { storageKey: string; groups: { heading: string; tasks: Task[] }[] }) {
  const [ticks, setTicks, ready] = useStored<string[]>(`checklist:${storageKey}`, [], isStringArray);
  const toggle = (id: string) => setTicks(ticks.includes(id) ? ticks.filter((k) => k !== id) : [...ticks, id]);
  const total = groups.reduce((n, g) => n + g.tasks.length, 0);
  const done = groups.reduce((n, g) => n + g.tasks.filter((t) => ticks.includes(t.id)).length, 0);

  return (
    <div className="print-sheet">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <p className="text-[15px] text-ink-muted" aria-live="polite">
          {ready ? `${done} of ${total} done` : `${total} jobs`}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-secondary" onClick={() => setTicks([])} disabled={!ready || done === 0}>
            Clear ticks
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            Print this list
          </button>
        </div>
      </div>
      {groups.map((g) => (
        <section key={g.heading} className="mt-10">
          <h2 className="text-[28px]">{g.heading}</h2>
          <ul className="mt-3 border-b border-line">
            {g.tasks.map((t) => (
              <TaskRow key={t.id} id={`chk-${storageKey}-${t.id}`} task={t} checked={ticks.includes(t.id)} ready={ready} onToggle={() => toggle(t.id)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
