import type { TravelLeadFormData } from "@/components/TravelLeadFields";
import { validDeparture } from "@/lib/travel-enquiry";
import type { EssentialService, EssentialSlug } from "@/lib/travel-essentials";

export type EssentialFormValues = Record<string, string>;
export const initialEssentialValues: EssentialFormValues = {
  name: "", phone: "", city: "Bangalore", destination: "", origin: "", departure: "", returnDate: "",
  tripType: "Return", cabin: "Economy", adults: "1", children: "0", infants: "0", travellers: "1",
  nationality: "Indian", residence: "India", visaType: "Tourism", rooms: "1", category: "Comfort / 3-star",
  budget: "", pickup: "", dropoff: "", pickupTime: "", flightNumber: "", bags: "1", vehicle: "Help me choose", notes: "",
};

export function essentialTripError(slug: EssentialSlug, v: EssentialFormValues, today: string): string {
  const destination = slug === "airport-transfers" ? v.dropoff : v.destination;
  if (!destination?.trim()) return slug === "airport-transfers" ? "Enter your drop-off location." : "Enter your destination.";
  if (!validDeparture(v.departure) || v.departure < today) return "Choose a valid travel date today or later.";
  const count = Number(slug === "flight-tickets" || slug === "hotel-booking" ? v.adults : v.travellers);
  if (!Number.isInteger(count) || count < 1 || count > 200) return "Enter between 1 and 200 travellers.";
  if (slug === "flight-tickets" || slug === "hotel-booking") {
    if (![v.children, ...(slug === "flight-tickets" ? [v.infants] : [])].every(value => Number.isInteger(Number(value)) && Number(value) >= 0)) return "Please check your traveller counts.";
    if (Number(v.adults) + Number(v.children) + (slug === "flight-tickets" ? Number(v.infants) : 0) > 200) return "For groups larger than 200, please call our team.";
  }
  if (slug === "flight-tickets") {
    if (!v.origin?.trim()) return "Enter your departure city or airport.";
    if (v.origin.trim().toLowerCase() === v.destination.trim().toLowerCase()) return "Your departure and destination must be different.";
    if (Number(v.infants) > Number(v.adults)) return "Each infant needs an accompanying adult. Please check your traveller counts.";
  }
  if (slug === "hotel-booking" || (slug === "flight-tickets" && v.tripType === "Return")) {
    if (!validDeparture(v.returnDate)) return slug === "hotel-booking" ? "Choose your check-out date." : "Choose your return date.";
    if (v.returnDate < v.departure || (slug === "hotel-booking" && v.returnDate === v.departure)) return slug === "hotel-booking" ? "Check-out must be after check-in." : "Your return date must be on or after departure.";
  }
  if (slug === "visa-assistance" && (!v.nationality?.trim() || !v.residence?.trim())) return "Enter your passport nationality and country of residence.";
  if (slug === "airport-transfers") {
    if (!v.pickup?.trim() || !v.pickupTime) return "Enter your pickup location and local pickup time.";
    if (v.pickup.trim().toLowerCase() === v.dropoff.trim().toLowerCase()) return "Pickup and drop-off must be different locations.";
  }
  return "";
}

export function essentialTravelData(service: EssentialService, v: EssentialFormValues): TravelLeadFormData {
  const lines: string[] = [];
  const add = (label: string, value: string) => { if (value?.trim()) lines.push(`${label}: ${value.trim()}`); };
  if (service.slug === "visa-assistance") {
    add("Visa destination country", v.destination); add("Passport nationality", v.nationality);
    add("Country of residence", v.residence); add("Purpose of visit", v.visaType);
  } else if (service.slug === "flight-tickets") {
    add("Trip type", v.tripType); add("From", v.origin); add("To", v.destination);
    if (v.tripType === "Return") add("Return date", v.returnDate);
    add("Cabin", v.cabin); add("Adults", v.adults); add("Children (2-11)", v.children); add("Infants (under 2)", v.infants);
  } else if (service.slug === "hotel-booking") {
    add("Check-in", v.departure); add("Check-out", v.returnDate); add("Rooms", v.rooms);
    add("Adults", v.adults); add("Children", v.children); add("Hotel preference", v.category); add("Budget per night (INR)", v.budget);
  } else {
    add("Pickup", v.pickup); add("Drop-off", v.dropoff); add("Pickup date", v.departure);
    add("Pickup time (local)", v.pickupTime); add("Flight number", v.flightNumber); add("Luggage pieces", v.bags); add("Vehicle preference", v.vehicle);
  }
  add("Additional requirements", v.notes);
  const travellers = service.slug === "flight-tickets" ? Number(v.adults) + Number(v.children) + Number(v.infants) : service.slug === "hotel-booking" ? Number(v.adults) + Number(v.children) : Number(v.travellers);
  return {
    name: v.name.trim(), phone: v.phone.trim(), area: service.slug === "flight-tickets" ? v.origin.trim() : v.city.trim(),
    projectType: service.name, destination: (service.slug === "airport-transfers" ? v.dropoff : v.destination).trim(),
    travelDate: v.departure, travellers: String(travellers), message: lines.join("\n"),
  };
}
