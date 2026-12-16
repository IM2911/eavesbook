import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using Eavesbook's free maintenance calendar, checklists and guides: general guidance, your safety, content and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" path="/terms">
      <p>
        These terms apply to {SITE.url}, run by {SITE.operator.name} ({SITE.operator.location}). By using the site you accept them. If you do not, please do not use it.
      </p>

      <h2>Free, no account</h2>
      <p>The calendar, checklists and guides are free to use. No account is needed and none is offered.</p>

      <h2>General guidance, not a home inspection</h2>
      <p>
        The intervals and steps on this site are general guidance for a typical house, taken from the sources each page links to. They are not an inspection of your home and do not replace the
        manual for your appliance, the label on an alarm or a qualified professional. Work on gas, electricity, roofs and chimneys can be dangerous: if you are unsure, hire someone qualified. In
        an emergency, such as a gas smell, a sounding carbon monoxide alarm or a fire, leave the house and call the emergency services.
      </p>

      <h2>Your safety and your work</h2>
      <p>
        You decide which jobs to do yourself and how. You are responsible for following the safety instructions of your tools and appliances, and for the work you carry out on your home.
      </p>

      <h2>Data you enter</h2>
      <p>
        Your ticks and settings are stored in your browser only, as the <Link href="/privacy-policy">privacy policy</Link> explains. Clearing your browser data deletes them.
      </p>

      <h2>Content</h2>
      <p>
        The text, code and design of this site belong to {SITE.name} unless stated otherwise. You may link to any page and quote short passages with a link back. Please do not republish whole
        guides.
      </p>

      <h2>Liability</h2>
      <p>
        We work to keep the guides correct and current, but the site is provided as it is, without warranties. To the extent the law allows, we are not liable for losses arising from
        the use of the site or reliance on its content. Nothing in these terms limits liability that cannot be limited by law, including your rights as a consumer.
      </p>

      <h2>Links and advertising</h2>
      <p>The site links to official sources and may show advertising. We are not responsible for the content of other websites or advertisers.</p>

      <h2>Law</h2>
      <p>These terms are governed by Spanish law. If you are a consumer, you also keep the protection of the mandatory law of the country where you live.</p>

      <h2>Changes</h2>
      <p>
        We may update these terms and will change the date at the top when we do. Questions: <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}
