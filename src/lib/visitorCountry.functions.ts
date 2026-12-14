import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";

function validCountry(value: unknown) {
  const code = typeof value === "string" ? value.toUpperCase() : "";
  return /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1" ? code : null;
}

function validCity(value: unknown) {
  if (typeof value !== "string") return null;
  const city = value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120);
  return city || null;
}

/** Approximate visitor location supplied by the edge network; never exact device GPS. */
export const getVisitorLocation = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const request = getRequest();
  const cf = (request as Request & { cf?: { country?: unknown; city?: unknown } }).cf;
  return {
    country: validCountry(cf?.country) ?? validCountry(getRequestHeader("cf-ipcountry")),
    city: validCity(cf?.city) ?? validCity(getRequestHeader("cf-ipcity")),
  };
});
