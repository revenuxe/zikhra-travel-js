import type { TravelLeadFormData } from "@/components/TravelLeadFields";
import { travelLeadMessage } from "@/components/TravelLeadFields";

export type LeadFormInput = {
  /** Reuse for retries of the same form submission. */
  submissionId?: string;
  name: string;
  phone: string;
  /** Locality / city — from Area select or custom */
  area: string;
  projectType?: string;
  message?: string;
  source: string;
  travel?: TravelLeadFormData;
};

export async function insertLead(input: LeadFormInput) {
 const t = input.travel;
 const lead = { id: input.submissionId || crypto.randomUUID(), name: input.name.trim(), phone: input.phone.trim(), area: input.area.trim(), project_type: input.projectType || null, source: input.source,
 message: t ? travelLeadMessage(t) : input.message || null, package_id: t?.packageId || null, package_name: t?.packageName || null, flight_option_id: t?.flightId || null, airline: t?.airline || null, sharing: t?.sharing || null, preferred_departure: t?.travelDate || null, travellers: t?.travellers ? Number(t.travellers) : null, price_per_adult: t?.pricePerAdult ?? null };
 try {
  const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
  const result = await response.json();
  return response.ok && result.saved ? { error: null } : { error: { message: result.error || 'Your enquiry could not be sent.' } };
 } catch { return { error: { message: 'Your enquiry could not be sent. Please try again.' } }; }
}
