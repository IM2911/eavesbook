import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { GUIDES } from "@/content/guides";
import { SOURCES, TASKS } from "@/content/tasks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who runs Eavesbook, where its maintenance intervals come from, how the site is funded and how to report a mistake.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Eavesbook" path="/about">
      <p>
        {SITE.name} is a free home maintenance calendar. It lists {TASKS.length} jobs that keep a house dry, warm and safe, puts each one in the month it belongs to, and explains how to do it
        in {GUIDES.length} guides. It is for anyone who owns or rents a house and would rather find a problem in October than in January.
      </p>
      <p>
        Most maintenance is not hard. It is easy to forget, because nothing reminds you until something fails. The calendar is the reminder, and the guides are there for the day you actually do
        the job.
      </p>

      <h2>Where the intervals come from</h2>
      <p>Every interval on the site comes from an organisation that sets it, and each job links to its source:</p>
      <ul>
        {Object.values(SOURCES).map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener">
              {s.title}
            </a>
          </li>
        ))}
      </ul>
      <p>
        Where no official body sets an interval, as with cleaning gutters, the site says it is common practice rather than presenting it as a rule. Most sources are from the United States; the
        practical steps apply widely, but local building rules and your appliance&apos;s manual come first.
      </p>

      <h2>Editorial standards</h2>
      <ul>
        <li>No interval, temperature or distance without a source on the same page.</li>
        <li>Jobs that need a professional (gas, chimneys, electrical faults) are labelled as such, never presented as do-it-yourself.</li>
        <li>Guides are reviewed when a source changes, and the date at the top of each guide shows the last review.</li>
        <li>Photographs are licensed from Wikimedia Commons and credited on the home page.</li>
      </ul>

      <h2>Who runs it</h2>
      <p>
        {SITE.name} is an independent project run by {SITE.operator.name}, based in {SITE.operator.location}. It is not a contractor and has no products to sell: the guides summarise what the
        linked authorities say, so you can check every line yourself.
      </p>

      <h2>How the site is paid for</h2>
      <p>
        The site is free. It may show advertising through Google AdSense in clearly marked spaces. Advertising never decides which jobs are listed or what a guide recommends. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link> and the <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        If an interval, a step or a link looks wrong, <Link href="/contact">tell us</Link> which page and which sentence, and the source you are reading. Corrections come first.
      </p>
    </LegalPage>
  );
}
