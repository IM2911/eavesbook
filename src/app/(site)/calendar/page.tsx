import type { Metadata } from "next";
import { AdSlot } from "@/components/ads/AdSlot";
import { Calendar } from "@/components/planner/Calendar";
import { PageHead } from "@/components/ui";
import { MONTHLY_TASKS } from "@/content/tasks";

export const metadata: Metadata = {
  title: "Home Maintenance Calendar: What to Do Each Month",
  description:
    "A free month-by-month home maintenance calendar: monthly safety checks plus seasonal jobs for heating, water heater, gutters, dryer vent and pipes. Works in both hemispheres.",
  alternates: { canonical: "/calendar" },
};

export default function CalendarPage() {
  return (
    <>
      <PageHead
        crumbs={[{ name: "Calendar", href: "/calendar" }]}
        title="Home maintenance calendar"
        lead={`Every month starts with the same ${MONTHLY_TASKS.length} safety checks, then adds the jobs of its season, each with the source for its interval. Tick them off as you go: the ticks stay in this browser.`}
      />
      <div className="wrap-page mt-10">
        <Calendar />
        <AdSlot placement="below-tool" />
      </div>
    </>
  );
}
