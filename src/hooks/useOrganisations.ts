import { getOrganisations } from "@/config/healthOrganisations";

/** The only way components read the health-organisation directory. */
export function useOrganisations() {
  return getOrganisations();
}
