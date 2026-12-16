import Link from "next/link";
import type { Task } from "@/content/tasks";

/** One job with its tick box. The box is disabled until stored ticks have been read, so a click is never lost. */
export function TaskRow({ task, id, checked, ready, onToggle }: { task: Task; id: string; checked: boolean; ready: boolean; onToggle: () => void }) {
  return (
    <li className="task">
      <input id={id} type="checkbox" checked={checked} disabled={!ready} onChange={onToggle} aria-describedby={`${id}-why`} />
      <div>
        <label htmlFor={id} className="task-title block cursor-pointer text-[17px] font-medium leading-snug">
          {task.title}
        </label>
        <p id={`${id}-why`} className="mt-1 max-w-[62ch] text-[15px] leading-relaxed text-ink-muted">
          {task.why}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          <span className="text-ink-muted">{task.interval}</span>
          {task.guide && (
            <Link href={`/guides/${task.guide}`} className="link">
              How to do it
            </Link>
          )}
          <a href={task.source.url} className="link" target="_blank" rel="noopener">
            Source
          </a>
        </p>
      </div>
    </li>
  );
}
