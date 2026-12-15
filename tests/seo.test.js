import assert from "node:assert/strict";
import test from "node:test";
import {
  SITE_URL,
  buildPersonJsonLd,
  buildRobots,
  buildSitemapEntries,
} from "../lib/site.js";
import { profile, skillGroups } from "../lib/data.js";

test("site URL is the canonical HTTPS origin without a trailing slash", () => {
  assert.equal(SITE_URL, "https://hamzakhan-com.netlify.app");
});

test("sitemap lists the homepage as the single canonical entry", () => {
  const entries = buildSitemapEntries();
  assert.equal(entries.length, 1);
  assert.equal(entries[0].url, SITE_URL);
  assert.equal(entries[0].priority, 1);
  assert.ok(!entries[0].url.includes("#"), "no anchor URLs in the sitemap");
});

test("robots allows all crawlers and points at the sitemap", () => {
  const robots = buildRobots();
  assert.equal(robots.rules.userAgent, "*");
  assert.equal(robots.rules.allow, "/");
  assert.equal(robots.sitemap, `${SITE_URL}/sitemap.xml`);
});

test("person JSON-LD carries name, headline and canonical URL", () => {
  const jsonLd = buildPersonJsonLd();
  assert.equal(jsonLd["@context"], "https://schema.org");
  assert.equal(jsonLd["@type"], "Person");
  assert.equal(jsonLd.name, profile.name);
  assert.equal(jsonLd.jobTitle, profile.headline);
  assert.equal(jsonLd.url, SITE_URL);
});

test("person JSON-LD links GitHub and LinkedIn via sameAs", () => {
  const jsonLd = buildPersonJsonLd();
  assert.deepEqual(jsonLd.sameAs, [profile.github, profile.linkedin]);
  assert.equal(jsonLd.email, `mailto:${profile.email}`);
});

test("person JSON-LD knowsAbout covers every listed skill once per group", () => {
  const jsonLd = buildPersonJsonLd();
  const expected = skillGroups.flatMap((group) => group.skills);
  assert.deepEqual(jsonLd.knowsAbout, expected);
  assert.ok(jsonLd.knowsAbout.includes("React.js"));
  assert.ok(jsonLd.knowsAbout.includes("Next.js"));
});
