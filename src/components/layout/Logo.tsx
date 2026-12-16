/** The dealt "arc" mark (taste-skill system.css): an arch, the shape of a doorway under the eaves. Same path as public/favicon.svg. */
export function LogoMark({ className = "size-6", inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path fill={inverse ? "#e6dbc7" : "#062b8a"} d="M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5h-6V12a3.5 3.5 0 0 0-7 0v9.5z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-xl tracking-tight text-ink">Eavesbook</span>
    </span>
  );
}
