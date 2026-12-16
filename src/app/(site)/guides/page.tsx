import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, PageHead } from "@/components/ui";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "Home Maintenance Guides",
  description: "Step-by-step home maintenance guides: smoke and CO alarms, furnace filters, HVAC tune-ups, gutters and ladders, dryer vents, water heaters, frozen pipes and fireplaces. Every interval sourced.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Guides", href: "/guides" }]}
        title="How to do each job"
        lead="One guide for each job in the calendar: how often, how to do it, what to leave to a professional, and the official source behind every interval."
      />
      <ul className="wrap-page mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="card group flex h-full flex-col overflow-hidden">
              {g.image && (
                <span className="block aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized webp */}
                  <img src={g.image.src} alt={g.image.alt} width={960} height={720} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
              )}
              <span className="flex flex-1 flex-col p-6">
                <span className="label">{g.navLabel}</span>
                <span className="mt-2 text-xl font-medium tracking-tight">{g.title}</span>
                <span className="mt-2 text-base leading-relaxed text-ink-muted">{g.summary}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-medium">
                  Read the guide <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
