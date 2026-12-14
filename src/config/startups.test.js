import { expect, test } from "bun:test";
import { startupRecords, isStartupVisible, visibleStartups, matchesStartup, startupBannerItems } from "./startups";
import { hasNoAdjacentGroup } from "../lib/interleave";

test("the supplied catalog preserves all 842 distinct startup records", () => {
  expect(startupRecords).toHaveLength(842);
  expect(new Set(startupRecords.map(s => s.slug)).size).toBe(842);
});
test("only unreachable, HTTP 404 and HTTP 410 hide a startup", () => {
  for (const status of ["unreachable", "http_404", "http_410"]) expect(isStartupVisible(status)).toBe(false);
  for (const status of [undefined, "ok", "http_403", "http_429", "http_503"]) expect(isStartupVisible(status)).toBe(true);
});
test("ophthalmology precedes other domains even if those are featured", () => {
  const rows = visibleStartups({});
  const lastEye = rows.findLastIndex(s => s.domain === "ophtalmologie");
  const eyes = rows.filter(s => s.domain === "ophtalmologie").length;
  expect(lastEye).toBe(eyes - 1);
  expect(rows.slice(0, eyes).every(s => s.domain === "ophtalmologie")).toBe(true);


});
test("country, continent, domain and company-name filters combine", () => {
  const entry = startupRecords.find(s => s.slug === "belkin-vision");
  if (!entry) throw new Error("Missing supplied Belkin record");
  expect(matchesStartup(entry, { domaine: "ophtalmologie", continent: "moyen-orient", pays: "IL", q: "BELKIN" })).toBe(true);
  expect(matchesStartup(entry, { pays: "FR" })).toBe(false);
  expect(matchesStartup(entry, { domaine: "neurotech" })).toBe(false);
});
test("the startup banner mixes countries instead of grouping them", () => {
  const items = startupBannerItems().slice(0, 42);
  expect(new Set(items.map(s => s.country.code)).size).toBeGreaterThanOrEqual(30);
  expect(hasNoAdjacentGroup(items, s => s.country.code)).toBe(true);
});
