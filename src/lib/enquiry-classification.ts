export const enquiryScopes = ["agency", "religious", "unspecified"] as const;
export type EnquiryScope = typeof enquiryScopes[number];
export const serviceLabels = {
  umrah: "Umrah", hajj: "Hajj enquiry", domestic: "Domestic holidays",
  international: "International holidays", honeymoon: "Honeymoon", corporate: "Corporate travel",
  flights: "Flights", visa: "Visa assistance", transfers: "Hotels & transfers", general: "Other / to discuss",
} as const;
export type EnquiryService = keyof typeof serviceLabels;
export const scopeLabels: Record<EnquiryScope, string> = { agency: "Travel agency", religious: "Religious travel", unspecified: "Unclassified" };
export const leadStatuses = ["new", "contacted", "quoted", "booked", "closed"] as const;

export function classifyEnquiry(input: { project_type?: string | null; package_name?: string | null; source?: string | null; page_path?: string | null; enquiry_scope?: EnquiryScope; service_type?: EnquiryService }) {
  const journey = `${input.project_type || ""} ${input.package_name || ""}`.toLowerCase();
  const service: EnquiryService = /hajj/.test(journey) ? "hajj" : /umrah/.test(journey) ? "umrah"
    : /honeymoon/.test(journey) ? "honeymoon" : /corporate|business/.test(journey) ? "corporate"
    : /domestic/.test(journey) ? "domestic" : /international|muslim-friendly/.test(journey) ? "international"
    : /visa/.test(journey) ? "visa" : /flight/.test(journey) ? "flights"
    : /hotel|transfer/.test(journey) ? "transfers" : "general";
  const scope: EnquiryScope = input.source === "agency-contact" ? "agency"
    : input.source === "umrah-contact" || input.page_path?.startsWith("/religious/") ? "religious"
    : service === "umrah" || service === "hajj" ? "religious"
    : service !== "general" ? "agency" : "unspecified";
  return { service_type: input.service_type && input.service_type !== "general" ? input.service_type : service,
    enquiry_scope: input.enquiry_scope && input.enquiry_scope !== "unspecified" ? input.enquiry_scope : scope };
}
