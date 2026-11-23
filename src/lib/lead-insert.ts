import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { TravelLeadFormData } from "@/components/TravelLeadFields";
import { OFFLINE_MESSAGE } from "@/lib/availability";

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

export async function insertLead(_client: SupabaseClient<Database>, _input: LeadFormInput) { return { error: { message: OFFLINE_MESSAGE } }; }
