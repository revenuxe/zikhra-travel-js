import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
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

export async function insertLead(client: SupabaseClient<Database>, input: LeadFormInput) {
 const t = input.travel;
 const leadId = input.submissionId || crypto.randomUUID();
 const result = await client.from("leads").insert({ id: leadId, name: input.name.trim(), phone: input.phone.trim(), area: input.area.trim(), project_type: input.projectType || null, source: input.source,
 message: t ? travelLeadMessage(t) : input.message || null, package_id: t?.packageId || null, package_name: t?.packageName || null, flight_option_id: t?.flightId || null, airline: t?.airline || null, sharing: t?.sharing || null, preferred_departure: t?.travelDate || null, travellers: t?.travellers ? Number(t.travellers) : null, price_per_adult: t?.pricePerAdult ?? null });
 const duplicate = result.error?.code === '23505' && result.error.message.includes('leads_pkey');
 if (!result.error || duplicate) {
  // Delivery is independent of navigation. The database trigger is the durable
  // source of truth, and the scheduled worker catches closed tabs/network errors.
  try { void fetch('/api/lead-notifications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ leadId }), keepalive: true }).catch(()=>{}); } catch { /* Saved enquiry remains queued. */ }
 }
 return duplicate ? { ...result, error: null } : result;
}
