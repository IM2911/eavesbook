import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { TASKS, type Cadence } from "@/content/tasks";

export const metadata: Metadata = {
  title: "How Often Should You…? Home Maintenance Intervals With Sources",
  description:
    "How often to test smoke alarms, change the furnace filter, flush the water heater, clean the dryer vent and the gutters, and the rest: one table, each interval with its source.",
  alternates: { canonical: "/how-often" },
};

const ORDER: Cadence[] = ["every-load", "monthly", "winter", "yearly", "twice-yearly"];

export default function HowOftenPage() {
  const rows = [...TASKS].sort((a, b) => ORDER.indexOf(a.cadence) - ORDER.indexOf(b.cadence));
  return (
    <>
      <PageHead
        crumbs={[{ name: "How often", href: "/how-often" }]}
        title="How often should you…?"
        lead="Every interval on this site in one table, from every load to once a year, with the organisation that sets it. Where nobody official sets one, the table says it is common practice."
      />
      <div className="wrap-page mt-12">
        <div className="table-wrap">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="py-3 pr-6 font-medium">
                  Job
                </th>
                <th scope="col" className="py-3 pr-6 font-medium">
                  How often
                </th>
                <th scope="col" className="py-3 pr-6 font-medium">
                  Source
                </th>
                <th scope="col" className="py-3 font-medium">
                  Guide
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} className="border-b border-line align-top">
                  <th scope="row" className="py-4 pr-6 font-medium">
                    {t.title}
                  </th>
                  <td className="py-4 pr-6">
                    {t.interval}
                    {t.practice && <span className="block text-[13px] text-ink-muted">Common practice</span>}
                  </td>
                  <td className="py-4 pr-6">
                    <a href={t.source.url} target="_blank" rel="noopener" className="link">
                      {t.source.title.split(" — ")[0]}
                    </a>
                  </td>
                  <td className="py-4">
                    {t.guide ? (
                      <Link href={`/guides/${t.guide}`} className="link">
                        Read
                      </Link>
                    ) : (
                      "–"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
          These are general intervals for a typical house. Your appliance&apos;s manual, the label on an alarm and a qualified professional who has seen your home come first. Hard water,
          trees over the roof, pets and heavy use all call for more frequent checks.
        </p>
      </div>
    </>
  );
}
