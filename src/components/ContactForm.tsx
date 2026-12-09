"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import TravelLeadFields, { emptyTravelLead, type TravelLeadFormData } from "@/components/TravelLeadFields";
import { insertLead } from "@/lib/lead-insert";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { COMPANY } from "@/lib/company";
export default function ContactForm({ scope = "religious" }: { scope?: "agency" | "religious" }) {
 const sectionRef = useRef<HTMLElement>(null);
 const submissionId = useRef<string | null>(null);
 const [value, setValue] = useState<TravelLeadFormData>(emptyTravelLead);
 const [pending, setPending] = useState(false); const [error, setError] = useState(""); const router = useRouter();
 useEffect(() => { const q = new URLSearchParams(window.location.search);
 setValue(v => ({ ...v, projectType: q.get("journey") || q.get("package") || "", packageId: q.get("packageId") || undefined, packageName: q.get("packageName") || undefined, flightId: q.get("flightId") || undefined, airline: q.get("airline") || undefined, sharing: q.get("sharing") || undefined, travelDate: q.get("departure") || "", travellers: q.get("travellers") || "", area: q.get("city") || "", destination: q.get("destination") || "", message: q.get("message") || "" })); }, []);
 useEffect(() => {
   const q = new URLSearchParams(window.location.search);
   if (window.location.hash !== "#enquiry" && !q.has("package") && !q.has("packageId")) return;
   const frame = requestAnimationFrame(() => {
     const firstField = sectionRef.current?.querySelector<HTMLInputElement>('input[autocomplete="name"]');
     firstField?.focus({ preventScroll: true });
     sectionRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
   });
   return () => cancelAnimationFrame(frame);
 }, []);
 return <section ref={sectionRef} id="enquiry" className="mx-auto w-full max-w-2xl scroll-mt-28 rounded-3xl border border-black/10 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.03)] sm:p-8">
 <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8b713e]">Your journey starts here</p><h2 className="mb-2 font-display text-3xl">Request a travel quotation</h2><p className="mb-6 text-sm leading-6 text-muted-foreground">Share a few details. We will help you with dates, availability and a personalised quote.</p>
 <form className="space-y-4" onSubmit={async e => { e.preventDefault(); if (pending) return; setError("");
 if (!value.name.trim() || !value.area.trim() || !value.projectType || !/^\+?[\d\s()-]{7,30}$/.test(value.phone.trim())) { setError("Please enter your name, valid phone number, departure city and journey."); return; }
 setPending(true); try {
 submissionId.current ??= crypto.randomUUID();
 const result = await insertLead({ ...value, submissionId: submissionId.current, source: scope === "agency" ? "agency-contact" : "umrah-contact", enquiryScope: scope, travel: value }); if (result.error) throw result.error; router.push("/thank-you");
 } catch { setError("Your enquiry could not be sent. Please try again, call us or send it on WhatsApp."); } finally { setPending(false); }
 }}><fieldset disabled={pending} className="space-y-4"><TravelLeadFields value={value} onChange={setValue} scope={scope} /><button type="submit" className="w-full rounded-xl bg-[#171717] px-5 py-3 text-white disabled:opacity-60">{pending ? "Sending..." : "Send enquiry"}</button></fieldset>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</form>
 <div className="mt-5 flex flex-wrap gap-4 text-sm underline"><a href={"tel:" + COMPANY.telephone}>Call {COMPANY.phone}</a><a href={getWhatsAppUrl(value.message || undefined)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div></section>;
}
