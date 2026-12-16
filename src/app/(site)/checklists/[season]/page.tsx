import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Checklist } from "@/components/planner/Checklist";
import { PageHead } from "@/components/ui";
import { getSeason, MONTHLY_TASKS, SEASONS, seasonalTasks } from "@/content/tasks";
import { MONTH_NAMES } from "@/lib/months";

export function generateStaticParams() {
  return SEASONS.map((s) => ({ season: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/checklists/[season]">): Promise<Metadata> {
  const s = getSeason((await params).season);
  if (!s) return {};
  return {
    title: `${s.name} Home Maintenance Checklist (Printable)`,
    description: `A printable ${s.name.toLowerCase()} home maintenance checklist: ${seasonalTasks(s).length} seasonal jobs plus the monthly safety checks, each with how to do it and its source.`,
    alternates: { canonical: `/checklists/${s.id}` },
  };
}

export default async function SeasonPage({ params }: PageProps<"/checklists/[season]">) {
  const s = getSeason((await params).season);
  if (!s) notFound();
  const others = SEASONS.filter((o) => o.id !== s.id);
  return (
    <>
      <PageHead crumbs={[{ name: "Checklists", href: "/checklists" }, { name: s.name, href: `/checklists/${s.id}` }]} title={`${s.name} home maintenance checklist`} lead={s.line}>
        <p className="mt-5 text-[15px] text-ink-muted">
          {s.months.map((m) => MONTH_NAMES[m - 1]).join(", ")} in the Northern Hemisphere. Ticks are saved in this browser.
        </p>
      </PageHead>
      <div className="wrap-page mt-10 max-w-4xl">
        <Checklist
          storageKey={s.id}
          groups={[
            { heading: `The ${s.name.toLowerCase()} jobs`, tasks: seasonalTasks(s) },
            { heading: "Every month, all year", tasks: MONTHLY_TASKS },
          ]}
        />
      </div>
      <nav aria-label="Other seasons" className="no-print wrap-page mt-16 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <span className="text-ink-muted">Other seasons:</span>
        {others.map((o) => (
          <Link key={o.id} href={`/checklists/${o.id}`} className="link">
            {o.name}
          </Link>
        ))}
        <Link href="/calendar" className="link">
          The whole year
        </Link>
      </nav>
    </>
  );
}
