import { describe, expect, it } from "bun:test";
import { locales } from "./types";
import { communication360Copy } from "./communication360";

describe("Communication 360", () => {
  it("uses the requested French positioning and names the core services", () => {
    const c = communication360Copy("fr");
    expect(c.title).toBe("Un accompagnement administratif et une gestion de la communication de votre cabinet.");
    const titles = c.items.map(([title]) => title);
    expect(titles).toContain("Google Business Profile");
    expect(titles).toContain("SEO local et international");
    expect(titles).toContain("Visibilité sur les plateformes IA");
    expect(titles).toContain("Création et gestion de site internet");
    expect(titles).toContain("Gestion des appels entrants et sortants");
    expect(titles).toContain("Communications unifiées");
  });

  it("provides twelve non-empty services and safeguards in every locale", () => {
    expect(locales).toHaveLength(19);
    for (const { code } of locales) {
      const c = communication360Copy(code);
      expect(c.items).toHaveLength(12);
      expect(c.items.flat().every((text) => text.trim().length > 0)).toBe(true);
      expect(c.title.trim()).not.toBe("");
      expect(c.lead.trim()).not.toBe("");
      expect(c.note.trim()).not.toBe("");
      expect(c.cta.trim()).not.toBe("");
    }
  });
});
