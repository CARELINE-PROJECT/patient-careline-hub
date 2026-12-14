import { readConsent } from "@/lib/consent";
import { countryOptions } from "@/config/countries";
import { specialtyIds, type SpecialtyId } from "@/config/specialties";

export const appointmentInitialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  country: "",
  practitionerType: "",
  reason: "",
  period: "",
  preference: "clinic",
  additional: "",
  consent: false,
};

const MEMORY_KEY = "careline.form-contact";
const CONTEXT_KEY = "careline.previous-specialty";
const memoryFields = ["firstName", "lastName", "email", "phone", "company", "practiceName", "city", "country"] as const;
type MemoryField = (typeof memoryFields)[number];
export type FormContactMemory = Partial<Record<MemoryField, string>>;

export function isSpecialtyId(value: unknown): value is SpecialtyId {
  return typeof value === "string" && specialtyIds.includes(value as SpecialtyId);
}

export function countryLabel(locale: string, code: string | null) {
  if (!code) return undefined;
  return countryOptions(locale).find((country) => country.code === code)?.label;
}

/** Fill only empty text fields; never overwrite something the visitor typed. */
export function mergeEmptyTextFields<T extends object>(values: T, additions: Record<string, string | undefined>): T {
  const next = { ...values } as Record<string, unknown>;
  const sensitiveFields = new Set(["reason", "message", "additional", "period", "practitionerType", "specialty", "consent"]);
  for (const [key, value] of Object.entries(additions)) {
    if (!sensitiveFields.has(key) && value && key in next && next[key] === "") next[key] = value;
  }
  return next as T;
}

export function readFormContactMemory(): FormContactMemory {
  if (typeof window === "undefined" || !readConsent()?.functional) return {};
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(MEMORY_KEY) ?? "{}");
    if (!raw || typeof raw !== "object") return {};
    const memory: FormContactMemory = {};
    for (const key of memoryFields) {
      const value = (raw as Record<string, unknown>)[key];
      if (typeof value === "string" && value.length <= 255) memory[key] = value;
    }
    return memory;
  } catch {
    return {};
  }
}

export function rememberFormField(field: string, value: string) {
  if (typeof window === "undefined" || !readConsent()?.functional) return;
  const key = field === "professionalEmail" ? "email" : field;
  if (!memoryFields.includes(key as MemoryField)) return;
  try {
    const memory = readFormContactMemory();
    if (value) memory[key as MemoryField] = value.slice(0, 255);
    else delete memory[key as MemoryField];
    window.localStorage.setItem(MEMORY_KEY, JSON.stringify(memory));
  } catch {
    // Autofill is optional when browser storage is unavailable.
  }
}

export function rememberPreviousSpecialty(id: SpecialtyId) {
  if (typeof window === "undefined") return;
  try { window.sessionStorage.setItem(CONTEXT_KEY, id); } catch { /* Session context is optional. */ }
}

export function consumePreviousSpecialty(): SpecialtyId | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.sessionStorage.getItem(CONTEXT_KEY);
    window.sessionStorage.removeItem(CONTEXT_KEY);
    return isSpecialtyId(value) ? value : null;
  } catch {
    return null;
  }
}

export function clearPreviousSpecialty() {
  if (typeof window === "undefined") return;
  try { window.sessionStorage.removeItem(CONTEXT_KEY); } catch { /* Storage may be disabled. */ }
}
