import { describe, expect, it } from "bun:test";
import { appointmentInitialValues, countryLabel, isSpecialtyId, mergeEmptyTextFields } from "./formPrefill";

describe("form prefill", () => {
  it("selects in-practice consultation by default", () => {
    expect(appointmentInitialValues.preference).toBe("clinic");
  });

  it("fills empty fields without overwriting visitor input", () => {
    const result = mergeEmptyTextFields({ firstName: "Aya", city: "", country: "", reason: "" }, { firstName: "Sam", city: "Paris", country: "France", reason: "must not be filled" });
    expect(result).toEqual({ firstName: "Aya", city: "Paris", country: "France", reason: "" });
  });

  it("accepts canonical previous-specialty IDs and rejects arbitrary values", () => {
    expect(isSpecialtyId("psychology")).toBe(true);
    expect(isSpecialtyId("../../private")).toBe(false);
    expect(isSpecialtyId(null)).toBe(false);
  });

  it("keeps localized country names for form payloads", () => {
    expect(countryLabel("fr", "US")).toBe("États-Unis");
    expect(countryLabel("fr", "XX")).toBeUndefined();
  });
});
