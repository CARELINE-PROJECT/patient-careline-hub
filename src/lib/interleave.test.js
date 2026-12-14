import { expect, test } from "bun:test";
import { interleaveByGroup, hasNoAdjacentGroup } from "./interleave";

const rows = [
  { name: "a1", country: "FR" }, { name: "a2", country: "FR" }, { name: "a3", country: "FR" },
  { name: "b1", country: "US" }, { name: "b2", country: "US" },
  { name: "c1", country: "DE" },
];

test("neighbours come from different countries while each country keeps its order", () => {
  const out = interleaveByGroup(rows, r => r.country);
  expect(out.map(r => r.name)).toEqual(["a1", "b1", "c1", "a2", "b2", "a3"]);
  expect(hasNoAdjacentGroup(out, r => r.country)).toBe(true);
});

test("nothing is lost or duplicated", () => {
  const out = interleaveByGroup(rows, r => r.country);
  expect(out).toHaveLength(rows.length);
  expect(new Set(out.map(r => r.name)).size).toBe(rows.length);
});

test("an empty list stays empty", () => {
  expect(interleaveByGroup([], r => r.country)).toEqual([]);
});
