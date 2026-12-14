import { describe, expect, test } from "bun:test";
import { filterOrganisations, getOrganisations, bannerOrganisationOrder } from "./healthOrganisations";
import { hasNoAdjacentGroup } from "../lib/interleave";

const { organisations } = getOrganisations();
describe("health organisation directory", () => {
  test("shows all 301 organisations without filters", () => expect(filterOrganisations(organisations, {}).length).toBe(301));
  test("search ignores accents and case", () => expect(filterOrganisations(organisations, { q: "MEDECINS SANS" }).some(o => o.nom === "Médecins Sans Frontières")).toBe(true));
  test("categories combine with OR", () => {
    const a = filterOrganisations(organisations, { cat: "OPH" }).length, b = filterOrganisations(organisations, { cat: "CHIR" }).length;
    const both = filterOrganisations(organisations, { cat: "OPH,CHIR" }).length;
    expect(both).toBeGreaterThanOrEqual(Math.max(a, b)); expect(both).toBeLessThanOrEqual(a + b);
  });
  test("worldwide organisations appear for every region", () => {
    const world = organisations.filter(o => o.zones_codes.includes("MONDE"));
    for (const zone of ["AFR", "ASIE", "EUR", "OCE"]) { const r = filterOrganisations(organisations, { zone }); expect(world.every(w => r.includes(w))).toBe(true); }
  });
  test("filters combine with AND", () => {
    const r = filterOrganisations(organisations, { pays: "FR", mg: "1" });
    expect(r.length).toBeGreaterThan(0); expect(r.every(o => o.pays_siege_code === "FR" && o.active_madagascar)).toBe(true);
  });
});

test("the associations banner mixes countries instead of grouping them", () => {
  const order = bannerOrganisationOrder(organisations);
  expect(order).toHaveLength(301);
  expect(hasNoAdjacentGroup(order, o => o.pays_siege_code)).toBe(true);
  expect(new Set(order.slice(0, 42).map(o => o.pays_siege_code)).size).toBeGreaterThanOrEqual(30);
});
