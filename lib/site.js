/**
 * Site-wide SEO helpers: canonical origin, sitemap / robots builders and
 * the Person structured data (JSON-LD) for the portfolio homepage.
 *
 * Kept framework-free (like lib/data.js) so the same logic is reused by
 * app/layout.js, app/sitemap.js, app/robots.js and the unit tests with
 * no dependencies.
 */

import { profile, skillGroups } from "./data.js";

export const SITE_URL = "https://hamzakhan-com.netlify.app";

/**
 * Sitemap entries for the public, indexable pages. The portfolio is a
 * single-page site, so the homepage is the one canonical URL; in-page
 * section anchors are intentionally not listed as separate entries.
 */
export function buildSitemapEntries() {
  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }];
}

/**
 * robots.txt rules: allow all crawlers (including AI search bots) on the
 * public portfolio and point them at the sitemap.
 */
export function buildRobots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

/**
 * schema.org Person structured data so search engines can connect the
 * portfolio with the GitHub and LinkedIn profiles (sameAs) and the
 * skills listed on the page (knowsAbout).
 */
export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: skillGroups.flatMap((group) => group.skills),
  };
}
