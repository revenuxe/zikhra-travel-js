"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Headphones, LockKeyhole, Phone } from "lucide-react";
import { essentialTravelData, essentialTripError, initialEssentialValues } from "@/lib/essential-enquiry";
import type { EssentialService } from "@/lib/travel-essentials";
import { insertLead } from "@/lib/lead-insert";
import { travelLeadMessage } from "@/components/TravelLeadFields";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { COMPANY } from "@/lib/company";
import EssentialSelect from "@/components/EssentialSelect";
import { countries } from "@/lib/countries";

const cities = ["Bangalore (BLR)", "Mumbai (BOM)", "Delhi (DEL)", "Hyderabad (HYD)", "Chennai (MAA)", "Kochi (COK)", "Dubai (DXB)", "Abu Dhabi (AUH)", "Jeddah (JED)", "Madinah (MED)", "Singapore (SIN)", "London (LHR)"];

export default function EssentialEnquiryForm({ service }: { service: EssentialService }) {
  const [values, setValues] = useState({ ...initialEssentialValues });
  const [step, setStep] = useState(1);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const submissionId = useRef<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setValues(v => ({ ...v, destination: (params.get("destination") || "").slice(0, 150), origin: (params.get("origin") || "").slice(0, 120) }));
    setReady(true);
  }, []);
  const set = (key: string, value: string) => { setValues(v => ({ ...v, [key]: value })); setError(""); };
  const changeStep = (next: number) => { setStep(next); setError(""); requestAnimationFrame(() => heading.current?.focus()); };
  const input = (key: string, label: string, options: { type?: string; placeholder?: string; required?: boolean; list?: string; min?: string | number; max?: number; autoComplete?: string } = {}) => <label className="te-field" key={key}><span>{label}{options.required === false && <small>Optional</small>}</span><input name={key} type={options.type || "text"} required={options.required !== false} value={values[key]} onChange={e => set(key, e.target.value)} maxLength={key === "phone" ? 30 : key === "destination" ? 150 : 120} {...options}/></label>;
  const select = (key: string, label: string, options: readonly string[], allowCustom = false, placeholder?: string) => <EssentialSelect key={key} name={key} label={label} value={values[key]} options={options} onChange={value => set(key, value)} allowCustom={allowCustom} placeholder={placeholder}/>;
  const count = (key: string, label: string, min = 0, max = 200) => input(key, label, { type: "number", min, max });
  const travel = essentialTravelData(service, values);
  const whatsapp = getWhatsAppUrl(`Hello Zikhra! I'd like help with ${service.name.toLowerCase()}.\n${travelLeadMessage(travel)}${values.name ? `\nName: ${values.name}` : ""}`);

  if (success) return <section id="enquiry" className="te-form-card te-success" aria-live="polite"><CheckCircle2 size={46}/><p className="te-kicker">YOU'RE ONE STEP CLOSER</p><h2 ref={heading} tabIndex={-1}>Your plans are with us.</h2><p>Thank you, {values.name}. Our team will contact you on <strong>{values.phone}</strong> to discuss your {service.name.toLowerCase()} enquiry.</p><div className="te-summary"><span>{values.destination || values.dropoff}</span><span>{values.departure} &middot; {travel.travellers} traveller{travel.travellers !== "1" ? "s" : ""}</span></div><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="te-button">Continue on WhatsApp</a><Link href="/travel-essentials" className="te-text-link">Explore other essentials</Link></section>;

  return <section id="enquiry" className="te-form-card" aria-labelledby="essential-form-title">
    <div className="te-form-heading"><span className="te-kicker">A FEW DETAILS. A PERSONALISED PLAN.</span><span className="te-form-icon"><Headphones size={21}/></span></div>
    <h2 ref={heading} id="essential-form-title" tabIndex={-1}>{step === 1 ? service.formTitle : "How can we reach you?"}</h2>
    <p>{step === 1 ? service.formIntro : "Your trip details are ready. Add your contact details and we'll take it from here."}</p>
    <ol className="te-steps" aria-label="Enquiry progress"><li aria-current={step === 1 ? "step" : undefined} className={step === 2 ? "is-complete" : ""}><span>{step === 2 ? <Check size={14}/> : "1"}</span>Trip details</li><li aria-current={step === 2 ? "step" : undefined}><span>2</span>Your details</li></ol>
    <form onSubmit={async event => {
      event.preventDefault();
      if (pending) return;
      const tripError = essentialTripError(service.slug, values, today);
      if (tripError) { setError(tripError); if (step === 2) setStep(1); return; }
      if (step === 1) { changeStep(2); return; }
      if (!values.name.trim() || !values.city.trim() || !/^\+?[\d\s()-]{7,30}$/.test(values.phone.trim())) { setError("Please enter your name, city and a valid phone number."); return; }
      setPending(true); setError("");
      try {
        submissionId.current ??= crypto.randomUUID();
        const result = await insertLead({ ...travel, submissionId: submissionId.current, source: `essentials-${service.slug}`, enquiryScope: "agency", travel });
        if (result.error) throw new Error(result.error.message);
        setSuccess(true);
        requestAnimationFrame(() => heading.current?.focus());
      } catch { setError("We couldn't send your enquiry. Your details are still here. Please try again or contact us on WhatsApp."); }
      finally { setPending(false); }
    }}>
      <fieldset disabled={!ready || pending}>
        <legend className="sr-only">{step === 1 ? "Your travel requirements" : "Your contact details"}</legend>
        {step === 1 ? <>
          {service.slug === "flight-tickets" && <div className="te-trip-toggle" role="group" aria-label="Trip type">{["Return", "One-way"].map(type => <button key={type} type="button" aria-pressed={values.tripType === type} onClick={() => set("tripType", type)}>{type}</button>)}</div>}
          <div className="te-form-grid">
            {service.slug === "visa-assistance" && <>
              {select("destination", "Visa destination country", countries, false, "Choose a country")}
              {select("visaType", "Purpose of visit", ["Tourism", "Business", "Visiting family / friends", "Transit", "Other / need advice"])}
              {input("nationality", "Passport nationality", { placeholder: "e.g. Indian" })}
              {select("residence", "Country of residence", countries, false, "Choose a country")}
              {input("departure", "Intended travel date", { type: "date", min: today })}
              {count("travellers", "Number of applicants", 1)}
            </>}
            {service.slug === "flight-tickets" && <>
              {select("origin", "From", cities, true, "City or airport")}
              {select("destination", "To", cities, true, "City or airport")}
              {input("departure", "Departure date", { type: "date", min: today })}
              {values.tripType === "Return" ? input("returnDate", "Return date", { type: "date", min: values.departure || today }) : select("cabin", "Cabin class", ["Economy", "Premium economy", "Business", "First"])}
              {values.tripType === "Return" && select("cabin", "Cabin class", ["Economy", "Premium economy", "Business", "First"])}
              {count("adults", "Adults (12+)", 1)}{count("children", "Children (2-11)")}{count("infants", "Infants (under 2)")}
            </>}
            {service.slug === "hotel-booking" && <>
              {input("destination", "Destination / preferred area", { placeholder: "City, neighbourhood or hotel" })}
              {select("category", "Your kind of stay", ["Comfort / 3-star", "Premium / 4-star", "Luxury / 5-star", "Budget-friendly", "Help me choose"])}
              {input("departure", "Check-in date", { type: "date", min: today })}
              {input("returnDate", "Check-out date", { type: "date", min: values.departure || today })}
              {count("adults", "Adults", 1)}{count("children", "Children")}{count("rooms", "Rooms", 1, 100)}
              {input("budget", "Budget per night (INR)", { type: "number", min: 1, max: 10000000, required: false, placeholder: "e.g. 5000" })}
            </>}
            {service.slug === "airport-transfers" && <>
              {input("pickup", "Pickup location", { placeholder: "Airport, hotel or full address" })}
              {input("dropoff", "Drop-off location", { placeholder: "Airport, hotel or full address" })}
              {input("departure", "Pickup date", { type: "date", min: today })}
              {input("pickupTime", "Pickup time (local)", { type: "time" })}
              {count("travellers", "Passengers", 1)}{count("bags", "Luggage pieces")}
              {select("vehicle", "Vehicle preference", ["Help me choose", "Sedan", "SUV / MPV", "Van / group vehicle"])}
              {input("flightNumber", "Flight number", { required: false, placeholder: "e.g. EK 565" })}
            </>}
          </div>
          <label className="te-field te-notes"><span>Anything else we should know?<small>Optional</small></span><textarea name="notes" rows={3} maxLength={3000} placeholder={service.slug === "flight-tickets" ? "Preferred airline, baggage, flexible dates or multi-city itinerary..." : service.slug === "hotel-booking" ? "Children's ages, meal preferences, accessibility or a favourite hotel..." : "Tell us about any preferences or special requests..."} value={values.notes} onChange={e => set("notes", e.target.value)}/></label>
        </> : <>
          <div className="te-summary"><strong>{service.name}</strong><span>{values.destination || `${values.pickup} to ${values.dropoff}`}</span><span>{values.departure} &middot; {travel.travellers} traveller{travel.travellers !== "1" ? "s" : ""}</span><button type="button" onClick={() => changeStep(1)}>Edit trip details</button></div>
          <div className="te-form-grid">{input("name", "Full name", { autoComplete: "name", placeholder: "Your name" })}{input("phone", "Phone / WhatsApp number", { type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" })}{input("city", "Your city", { autoComplete: "address-level2", placeholder: "e.g. Bangalore" })}</div>
          <p className="te-consent">By sending, you agree that Zikhra may contact you about this enquiry. Read our <Link href="/privacy">Privacy Policy</Link>.</p>
        </>}
        {error && <p role="alert" className="te-error">{error}</p>}
        <div className="te-form-actions">{step === 2 && <button type="button" className="te-back" onClick={() => changeStep(1)}>Back</button>}<button type="submit" className="te-button">{pending ? "Sending your enquiry..." : step === 1 ? "Continue to your details" : "Send my enquiry"}</button></div>
      </fieldset>
    </form>
    <p className="te-form-footnote"><LockKeyhole size={14}/> No payment required. Your enquiry goes to our travel team.</p>
    <div className="te-form-contact"><a href={whatsapp} target="_blank" rel="noopener noreferrer">Prefer WhatsApp?</a><a href={`tel:${COMPANY.telephone}`}><Phone size={14}/> Call our team</a></div>
  </section>;
}
