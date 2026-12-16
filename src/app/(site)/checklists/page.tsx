import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, PageHead } from "@/components/ui";
import { SEASONS, seasonalTasks } from "@/content/tasks";
import { MONTH_NAMES } from "@/lib/months";

export const metadata: Metadata = {
  title: "Seasonal Home Maintenance Checklists",
  description: "Printable spring, summer, autumn and winter home maintenance checklists, each with the monthly safety checks and the season's own jobs.",
  alternates: { canonical: "/checklists" },
};

const PHOTO: Record<string, { src: string; alt: string }> = {
  spring: { src: "/assets/img/photo-f94031815-960.webp", alt: "A grey clapboard house with a wide porch and tulips in the front bed" },
  summer: { src: "/assets/img/photo-f187629268-960.webp", alt: "A petrol lawn mower on a green lawn beside a white house" },
  autumn: { src: "/assets/img/photo-f148266906-960.webp", alt: "A metal gutter along a roof edge with autumn leaves caught in it" },
  winter: { src: "/assets/img/photo-f153509542-960.webp", alt: "A stone house with a red door under fresh snow among pine trees" },
};

export default function ChecklistsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Checklists", href: "/checklists" }]}
        title="A checklist for every season"
        lead="Print one, stick it inside a cupboard door, tick it off. Each list has the season's own jobs and the checks that come round every month."
      />
      <ul className="wrap-page mt-12 grid gap-6 md:grid-cols-2">
        {SEASONS.map((s) => (
          <li key={s.id}>
            <Link href={`/checklists/${s.id}`} className="card group flex h-full flex-col overflow-hidden">
              <span className="block aspect-[16/9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized webp */}
                <img src={PHOTO[s.id].src} alt={PHOTO[s.id].alt} width={960} height={540} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className="label">
                  {s.months.map((m) => MONTH_NAMES[m - 1]).join(", ")} · {seasonalTasks(s).length} seasonal jobs
                </span>
                <span className="mt-2 text-2xl font-medium tracking-tight">{s.name} checklist</span>
                <span className="mt-2 text-base leading-relaxed text-ink-muted">{s.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-medium">
                  Open the list <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wrap-page mt-8 text-[15px] text-ink-muted">Seasons follow the Northern Hemisphere. South of the equator, use the opposite season, or switch the calendar to the Southern Hemisphere.</p>
    </>
  );
}
