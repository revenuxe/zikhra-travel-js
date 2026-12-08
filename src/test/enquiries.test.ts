import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { COMPANY } from "@/lib/company";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { localBusinessSchema } from "@/lib/seo";
import { insertLead } from "@/lib/lead-insert";
vi.mock("@/components/TravelLeadFields", () => ({ travelLeadMessage: () => "Package enquiry" }));
describe("restored travel enquiries", () => {
  it("opens WhatsApp with the supplied business phone and preserves message characters", () => {
    const url = new URL(getWhatsAppUrl("Family & Umrah + flights?"));
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/919886285028");
    expect(url.searchParams.get("text")).toBe("Family & Umrah + flights?");
  });
  it("publishes the same business identity in local schema", () => {
    const schema = localBusinessSchema();
    expect(schema["@type"]).toBe("TravelAgency");
    expect(schema.telephone).toBe(COMPANY.telephone);
    expect(schema.address).toMatchObject({ postalCode: "560043", addressCountry: "IN", addressLocality: "Bengaluru" });
    expect(schema.address.streetAddress).toContain("575, 8th Main Rd");
  });
  it("submits an enquiry and preserves database failures", async () => {
    const error = { message: "Connection failed" };
    const insert = vi.fn().mockResolvedValue({ error });
    const from = vi.fn().mockReturnValue({ insert });
    const client = { from } as unknown as SupabaseClient<Database>;
    const result = await insertLead(client, { submissionId: '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df', name: " A Traveller ", phone: " 9886285028 ", area: " Bengaluru ", source: "contact", message: "Umrah enquiry" });
    expect(from).toHaveBeenCalledWith("leads");
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ name: "A Traveller", phone: "9886285028", area: "Bengaluru", message: "Umrah enquiry" }));
    expect(result.error).toBe(error);
  });
  it('keeps a saved lead successful when the immediate email request fails', async () => {
    const fetchMock = vi.fn().mockRejectedValue(Error('offline'));
    vi.stubGlobal('fetch', fetchMock);
    const insert = vi.fn().mockResolvedValue({ error: null });
    const client = { from: () => ({ insert }) } as unknown as SupabaseClient<Database>;
    const submissionId = '03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df';
    try {
      const result = await insertLead(client, { submissionId, name: 'Traveller', phone: '9886285028', area: 'Bangalore', source: 'contact' });
      expect(result.error).toBeNull();
      expect(fetchMock).toHaveBeenCalledWith('/api/lead-notifications', expect.objectContaining({ keepalive: true, body: JSON.stringify({ leadId: submissionId }) }));
      expect(insert).toHaveBeenCalledWith(expect.objectContaining({ id: submissionId }));
    } finally { vi.unstubAllGlobals(); }
  });
});
