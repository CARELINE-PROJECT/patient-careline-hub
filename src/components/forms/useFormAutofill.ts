import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { LocaleCode } from "@/i18n/types";
import { getVisitorLocation } from "@/lib/visitorCountry.functions";
import { countryLabel, mergeEmptyTextFields, readFormContactMemory } from "@/lib/formPrefill";

/** Consented contact memory plus privacy-safe, approximate edge geolocation. */
export function useFormAutofill<T extends object>(setValues: Dispatch<SetStateAction<T>>, locale: LocaleCode) {
  useEffect(() => {
    let active = true;
    const memory = readFormContactMemory();
    const additions: Record<string, string | undefined> = { ...memory };
    if (memory.email) additions["professionalEmail"] = memory.email;
    setValues((previous) => mergeEmptyTextFields(previous, additions));

    getVisitorLocation().then(({ country, city }) => {
      if (!active) return;
      setValues((previous) => mergeEmptyTextFields(previous, {
        country: countryLabel(locale, country),
        city: city ?? undefined,
      }));
    }).catch(() => {
      // Fields stay editable when approximate location is unavailable.
    });
    return () => { active = false; };
  }, [locale, setValues]);
}
