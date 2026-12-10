"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cateringOptions, type CateringService } from "@/lib/catering-services";
import { insertLead } from "@/lib/lead-insert";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { validDeparture } from "@/lib/travel-enquiry";

export default function CateringBookingForm({ service, initialOption }: { service: CateringService; initialOption?: string }) {
  const [values, setValues] = useState({
    option: initialOption || "Help me choose", venue: "", date: "", guests: "", guestEstimate: "", budget: "",
    food: "Please advise", serving: "Please advise", meal: service.slug === "iftar-gatherings" ? "Iftar & dinner" : "Please advise",
    time: "", cuisine: "", dietary: "", notes: "", name: "", phone: "", city: "Bengaluru",
  });
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const submissionId = useRef<string | null>(null);
  const locked = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const option = params.get("option");
    setValues(v => ({ ...v,
      option: cateringOptions(service.slug).some(o => o.name === option) ? option! : v.option,
      venue: (params.get("venue") || "").slice(0, 150),
      date: validDeparture(params.get("date") || "") ? params.get("date")! : "",
      guestEstimate: (params.get("guestEstimate") || "").slice(0, 80),
      budget: (params.get("budget") || "").slice(0, 120),
    }));
  }, [service.slug]);

  const set = (key: keyof typeof values, value: string) => {
    setValues(v => ({ ...v, [key]: value }));
    setError("");
    submissionId.current = null;
  };
  const move = (next: number) => {
    setStep(next); setError("");
    requestAnimationFrame(() => heading.current?.focus());
  };
  const message = [
    `Catering occasion: ${service.name}`, `Menu option: ${values.option}`, `Date: ${values.date}`,
    `Venue: ${values.venue}`, `Guests: ${values.guests}`, values.guestEstimate && `Original guest estimate: ${values.guestEstimate}`,
    `Budget: ${values.budget || "To discuss"}`, `Food preference: ${values.food}`, `Serving style: ${values.serving}`,
    `Meal: ${values.meal}`, `Serving time: ${values.time || "To discuss"}`, `Preferred dishes / cuisine: ${values.cuisine || "To discuss"}`,
    `Dietary needs / allergies: ${values.dietary || "To discuss"}`, `Additional services: ${services.join(", ") || "To discuss"}`,
    values.notes && `Additional requirements: ${values.notes}`,
  ].filter(Boolean).join("\n");
  const whatsapp = getWhatsAppUrl(`Hello Zikhra Catering!\n${message}\nName: ${values.name}`);

  const field = (key: keyof typeof values, label: string, type = "text", optional = false) => (
    <label className="ev-field"><span>{label}{optional ? " (optional)" : ""}</span>
      <input name={key} type={type} value={values[key]} onChange={e => set(key, e.target.value)} required={!optional}
        maxLength={key === "phone" ? 30 : key === "name" || key === "city" || key === "budget" ? 120 : 150}
        min={type === "date" ? today : type === "number" ? 1 : undefined} max={type === "number" ? 10000 : undefined}
        autoComplete={key === "name" ? "name" : key === "phone" ? "tel" : undefined}/>
    </label>
  );
  const select = (key: keyof typeof values, label: string, choices: string[]) => (
    <label className="ev-field"><span>{label}</span><select name={key} value={values[key]} onChange={e => set(key, e.target.value)}>{choices.map(choice => <option key={choice}>{choice}</option>)}</select></label>
  );

  if (success) return <section id="catering-booking" className="ev-form ev-success" role="status">
    <CheckCircle2 size={42}/><h2>Your menu enquiry is with us.</h2>
    <p>Thank you, {values.name}. Our team will contact you on {values.phone} about catering for {service.name.toLowerCase()}. Your menu and booking are subject to availability and confirmation.</p>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="th-dark-button">Continue on WhatsApp</a>
    <Link href="/catering/services">Explore catering services</Link>
  </section>;

  return <section id="catering-booking" className="ev-form" aria-labelledby="catering-form-title">
    <span className="th-kicker">{service.name.toUpperCase()} · CATERING ENQUIRY</span>
    <h2 id="catering-form-title" ref={heading} tabIndex={-1}>{step === 1 ? "Let's talk about your menu." : "How can we reach you?"}</h2>
    <p>{step === 1 ? "Share your gathering, favourite flavours and the service you have in mind." : "Your catering details are ready. Add your contact details to request a personalised quote."}</p>
    <ol className="ev-steps" aria-label="Enquiry progress"><li aria-current={step === 1 ? "step" : undefined}>1. Menu & gathering</li><li aria-current={step === 2 ? "step" : undefined}>2. Your details</li></ol>
    <form onSubmit={async e => {
      e.preventDefault();
      if (locked.current) return;
      if (!values.venue.trim() || !validDeparture(values.date) || values.date < today || !Number.isInteger(Number(values.guests)) || Number(values.guests) < 1 || Number(values.guests) > 10000) {
        setError("Enter a venue or locality, a valid date today or later and between 1 and 10,000 guests."); setStep(1); return;
      }
      if (step === 1) { move(2); return; }
      if (!values.name.trim() || !values.city.trim() || !/^\+?[\d\s()-]{7,30}$/.test(values.phone.trim())) {
        setError("Enter your name, city and a valid phone number."); return;
      }
      locked.current = true; setPending(true); setError("");
      try {
        submissionId.current ??= crypto.randomUUID();
        const result = await insertLead({ submissionId: submissionId.current, name: values.name, phone: values.phone, area: values.city,
          projectType: `Catering: ${service.name}`, source: `catering-${service.slug}`, enquiryScope: "agency", message });
        if (result.error) throw new Error(result.error.message);
        setSuccess(true);
      } catch { setError("We couldn't send your catering enquiry. Your details are still here. Please try again or contact us on WhatsApp."); }
      finally { setPending(false); locked.current = false; }
    }}>
      <fieldset disabled={pending}><legend className="sr-only">{step === 1 ? "Menu and gathering details" : "Contact details"}</legend>
        {step === 1 ? <>
          {values.guestEstimate && <p className="ev-consent">Your guest estimate: {values.guestEstimate}. Add an expected number below so we can plan portions.</p>}
          <div className="ev-form-grid">
            {select("option", "Menu starting point", ["Help me choose", ...cateringOptions(service.slug).map(o => o.name)])}
            {field("venue", "Catering venue or locality")}
            {field("date", "Preferred catering date", "date")}
            {field("guests", "Expected guests", "number")}
            {select("food", "Food preference", ["Please advise", "Vegetarian", "Non-vegetarian", "Both vegetarian & non-vegetarian"])}
            {select("serving", "Serving style", ["Please advise", "Buffet", "Served / plated meal", "Packed meals", "Snacks & refreshments"])}
            {select("meal", "Meal or occasion timing", ["Please advise", "Breakfast / brunch", "Lunch", "High tea / snacks", "Dinner", "Iftar & dinner", "Multiple meals"])}
            {field("time", "Preferred serving time", "time", true)}
            {field("budget", "Estimated total budget (INR)", "text", true)}
            {field("cuisine", "Preferred dishes or cuisine", "text", true)}
          </div>
          <label className="ev-field"><span>Dietary needs or allergies (optional)</span><textarea name="dietary" rows={3} maxLength={1000} value={values.dietary} onChange={e => set("dietary", e.target.value)} placeholder="Vegetarian portions, ingredient restrictions or allergies to discuss with the team…"/></label>
          <p className="ev-consent">Please discuss any allergies with our team before booking so preparation requirements and limitations can be confirmed.</p>
          <fieldset className="ev-arrangements"><legend>What else would you like help with? (optional)</legend>
            {["Menu planning", "Serving staff", "Crockery & cutlery", "Buffet setup", "Beverages", "Cleanup arrangements"].map(label => <label key={label}><input type="checkbox" checked={services.includes(label)} onChange={e => { setServices(v => e.target.checked ? [...v, label] : v.filter(item => item !== label)); submissionId.current = null; }}/>{label}</label>)}
          </fieldset>
          <label className="ev-field"><span>Anything else we should know? (optional)</span><textarea name="notes" rows={3} maxLength={1500} value={values.notes} onChange={e => set("notes", e.target.value)} placeholder="Venue facilities, meal schedule, service needs or other preferences…"/></label>
        </> : <>
          <div className="ev-summary"><strong>{service.name} · {values.option}</strong><span>{values.date} · {values.guests} guests · {values.venue}</span><span>{values.food} · {values.serving}</span><span>{values.meal}{values.time ? ` · ${values.time}` : ""}</span><span>{values.budget || "Budget to discuss"}</span></div>
          <div className="ev-form-grid">{field("name", "Your name")}{field("phone", "Phone / WhatsApp", "tel")}{field("city", "Your city")}</div>
          <p className="ev-consent">By submitting, you ask Zikhra to contact you about your catering enquiry. Read our <Link href="/privacy">Privacy Policy</Link>. This enquiry does not confirm a booking.</p>
        </>}
        {error && <p className="ev-error" role="alert">{error}</p>}
        <div className="ev-form-actions">{step === 2 && <button type="button" onClick={() => move(1)}>Back</button>}<button className="th-dark-button" type="submit" disabled={pending}>{pending ? <><Loader2 size={16} className="animate-spin"/> Sending…</> : step === 1 ? "Continue to your details" : "Request my catering quote"}</button></div>
      </fieldset>
    </form>
    <a className="ev-back" href={whatsapp} target="_blank" rel="noopener noreferrer">Prefer WhatsApp? Talk to us ↗</a>
  </section>;
}
