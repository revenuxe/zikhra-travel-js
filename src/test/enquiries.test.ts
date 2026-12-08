import { describe, expect, it, vi } from "vitest";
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
  it('submits trimmed enquiry data through the server endpoint', async () => {
    const mock = vi.fn().mockResolvedValue(Response.json({ saved: true, emailSent: true }));vi.stubGlobal('fetch',mock);
    try {
      const result = await insertLead({submissionId:'03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df',name:' Traveller ',phone:' 9886285028 ',area:' Bangalore ',source:'contact'});
      expect(result.error).toBeNull();
      expect(mock.mock.calls[0][0]).toBe('/api/enquiries');
      expect(JSON.parse(mock.mock.calls[0][1].body)).toEqual(expect.objectContaining({name:'Traveller',phone:'9886285028',area:'Bangalore'}));
    } finally {vi.unstubAllGlobals();}
  });
  it('keeps saved leads successful when email is unavailable', async () => {
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue(Response.json({saved:true,emailSent:false})));
    try {expect((await insertLead({submissionId:'03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df',name:'Traveller',phone:'9886285028',area:'Bangalore',source:'contact'})).error).toBeNull();}finally{vi.unstubAllGlobals();}
  });
});
