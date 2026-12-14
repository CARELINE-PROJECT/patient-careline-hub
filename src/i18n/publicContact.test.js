import { describe, expect, it } from "bun:test";
import { locales } from "./types";
import { contactSentenceByLocale } from "@/components/site/ContactAwareText";

describe("public contact links", () => {
  it("provides a contact-form sentence without a public email in every locale", () => {
    expect(Object.keys(contactSentenceByLocale)).toHaveLength(19);
    for (const { code } of locales) {
      expect(contactSentenceByLocale[code].trim()).not.toBe("");
      expect(contactSentenceByLocale[code]).not.toContain("contact@careline.doctor");
    }
  });
});
