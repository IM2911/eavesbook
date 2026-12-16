/**
 * Site-wide configuration. Values that differ per deployment come from
 * NEXT_PUBLIC_* variables (see .env.example). Nothing secret belongs here:
 * every NEXT_PUBLIC_ value ends up in the browser bundle.
 */

function cleanUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE = {
  name: "Eavesbook",
  tagline: "Home maintenance, month by month",
  description:
    "A free home maintenance calendar: what to check each month and each season to keep a house dry, warm and safe, with how-to guides that cite their sources. No account; your ticks stay in your browser.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL when a custom domain is connected. */
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://eavesbook.pages.dev"),
  /** Operator (an individual). The email is intentionally not published. */
  operator: {
    name: "Izam Montilla Gómez",
    location: "Barcelona, Spain",
  },
  /** Formspree endpoint for the contact form. Override with NEXT_PUBLIC_CONTACT_FORM_ENDPOINT. */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "https://formspree.io/f/xnpdnwjl",
  contactRetention: "one month",
  lastReviewed: "2026-12-16",
  locale: "en",
  /** Prefix of every key this site writes to localStorage. */
  storagePrefix: "eavesbook:",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
