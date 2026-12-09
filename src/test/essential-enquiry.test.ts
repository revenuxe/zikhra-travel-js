import { describe, expect, it } from "vitest";
import { essentialTravelData, essentialTripError, initialEssentialValues } from "@/lib/essential-enquiry";
import { getEssentialService } from "@/lib/travel-essentials";
import { travelLeadMessage } from "@/components/TravelLeadFields";
import { enquirySchema } from "@/lib/enquiry-schema";
import { classifyEnquiry } from "@/lib/enquiry-classification";
import { countries } from "@/lib/countries";

const values = { ...initialEssentialValues, name: "Traveller", phone: "9886285028", departure: "2030-12-10", returnDate: "2030-12-17", destination: "Dubai", origin: "Bangalore", pickup: "BLR Airport", dropoff: "HBR Layout", pickupTime: "14:30" };
const today = "2030-12-09";

describe("service-specific travel enquiries", () => {
  it("offers the full country and territory list including Iraq and Syria", () => {
    expect(countries).toHaveLength(249);
    expect(new Set(countries).size).toBe(249);
    expect(countries).toEqual(expect.arrayContaining(["Iraq", "Syria", "India", "Saudi Arabia", "United Arab Emirates"]));
  });
  it("rejects invalid dates, reversed dates, identical airports and unaccompanied infants", () => {
    expect(essentialTripError("visa-assistance", { ...values, departure: "2030-02-30" }, today)).toMatch(/valid travel date/);
    expect(essentialTripError("visa-assistance", { ...values, departure: "2030-12-08" }, today)).toMatch(/today or later/);
    expect(essentialTripError("flight-tickets", { ...values, returnDate: "2030-12-09" }, today)).toMatch(/return date/);
    expect(essentialTripError("flight-tickets", { ...values, destination: " bangalore " }, today)).toMatch(/must be different/);
    expect(essentialTripError("flight-tickets", { ...values, infants: "2" }, today)).toMatch(/accompanying adult/);
    expect(essentialTripError("hotel-booking", { ...values, returnDate: values.departure }, today)).toMatch(/after check-in/);
    expect(essentialTripError("hotel-booking", { ...values, adults: "200", children: "1" }, today)).toMatch(/larger than 200/);
    expect(essentialTripError("airport-transfers", { ...values, pickupTime: "" }, today)).toMatch(/pickup time/);
  });

  it("ignores stale return dates for one-way tickets and preserves the full passenger breakdown", () => {
    const service = getEssentialService("flight-tickets")!;
    const oneWay = { ...values, tripType: "One-way", returnDate: "2020-01-01", adults: "2", children: "1", infants: "1", cabin: "Business" };
    expect(essentialTripError(service.slug, oneWay, today)).toBe("");
    const travel = essentialTravelData(service, oneWay);
    expect(travel).toMatchObject({ area: "Bangalore", destination: "Dubai", travellers: "4", travelDate: "2030-12-10" });
    expect(travel.message).toContain("Cabin: Business");
    expect(travel.message).toContain("Children (2-11): 1");
    expect(travel.message).not.toContain("Return date");
  });

  it.each([
    ["visa-assistance", "visa", ["Visa destination country: Dubai", "Passport nationality: Indian", "Country of residence: India", "Purpose of visit: Tourism"]],
    ["flight-tickets", "flights", ["From: Bangalore", "To: Dubai", "Return date: 2030-12-17", "Cabin: Economy"]],
    ["hotel-booking", "transfers", ["Check-in: 2030-12-10", "Check-out: 2030-12-17", "Rooms: 1", "Hotel preference: Comfort / 3-star"]],
    ["airport-transfers", "transfers", ["Pickup: BLR Airport", "Drop-off: HBR Layout", "Pickup time (local): 14:30", "Luggage pieces: 1"]],
  ] as const)("preserves %s requirements in the dashboard/email message and accepts the existing API schema", (slug, serviceType, expectedDetails) => {
    const service = getEssentialService(slug)!;
    expect(essentialTripError(slug, values, today)).toBe("");
    const travel = essentialTravelData(service, values);
    const classification = classifyEnquiry({ project_type: travel.projectType, enquiry_scope: "agency" });
    expect(classification).toEqual({ enquiry_scope: "agency", service_type: serviceType });
    const message = travelLeadMessage(travel);
    for (const detail of expectedDetails) expect(message).toContain(detail);
    expect(enquirySchema.safeParse({
      id: "03b6cbac-cb6e-4ea9-8d4e-a34b2c9fb0df", name: travel.name, phone: travel.phone,
      area: travel.area, project_type: travel.projectType, message, source: `essentials-${slug}`, ...classification,
      destination: travel.destination, page_path: `/travel-essentials/${slug}`, package_id: null, package_name: null,
      flight_option_id: null, airline: null, sharing: null, preferred_departure: travel.travelDate,
      travellers: Number(travel.travellers), price_per_adult: null,
    }).success).toBe(true);
  });
});
