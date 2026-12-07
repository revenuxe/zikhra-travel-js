import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { TravelLeadFormData } from "@/components/TravelLeadFields";
import { travelLeadMessage } from "@/components/TravelLeadFields";

export type LeadFormInput = {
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
 return client.from("leads").insert({ name: input.name.trim(), phone: input.phone.trim(), area: input.area.trim(), project_type: input.projectType || null, source: input.source,
 message: t ? travelLeadMessage(t) : input.message || null, package_id: t?.packageId || null, package_name: t?.packageName || null, flight_option_id: t?.flightId || null, airline: t?.airline || null, sharing: t?.sharing || null, preferred_departure: t?.travelDate || null, travellers: t?.travellers ? Number(t.travellers) : null, price_per_adult: t?.pricePerAdult ?? null });
}
