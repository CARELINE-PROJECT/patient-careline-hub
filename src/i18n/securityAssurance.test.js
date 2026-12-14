import { describe, expect, it } from "bun:test";
import { locales } from "./types";
import { securityAssuranceCopy } from "./securityAssurance";

describe("security assurance translations", () => {
  it("provides complete content in every public locale", () => {
    expect(Object.keys(securityAssuranceCopy)).toHaveLength(19);
    for (const { code } of locales) {
      const copy = securityAssuranceCopy[code];
      expect(copy.levels).toHaveLength(3);
      expect(copy.standards).toHaveLength(5);
      expect(copy.levels.flat().every((text) => text.trim().length > 0)).toBe(true);
      expect(copy.standards.flat().every((text) => text.trim().length > 0)).toBe(true);
      if (code !== "en") expect(copy).not.toBe(securityAssuranceCopy.en);
    }
  });
});
