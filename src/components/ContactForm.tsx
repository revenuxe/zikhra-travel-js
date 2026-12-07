"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TravelLeadFields, { emptyTravelLead, type TravelLeadFormData } from "@/components/TravelLeadFields";
import { getSupabaseClient } from "@/integrations/supabase/client";
import { insertLead } from "@/lib/lead-insert";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { COMPANY } from "@/lib/company";
export default function ContactForm() {
 const [value, setValue] = useState<TravelLeadFormData>(emptyTravelLead);
 const [pending, setPending] = useState(false); const [error, setError] = useState(""); const router = useRouter();
 useEffect(() => { const q = new URLSearchParams(window.location.search);
 setValue(v => ({ ...v, projectType: q.get("journey") || q.get("package") || "", packageId: q.get("packageId") || undefined, packageName: q.get("packageName") || undefined, flightId: q.get("flightId") || undefined, airline: q.get("airline") || undefined, sharing: q.get("sharing") || undefined, travelDate: q.get("departure") || "", travellers: q.get("travellers") || "", area: q.get("city") || "", message: q.get("message") || "" })); }, []);
 return <section id="enquiry" className="mx-auto max-w-2xl rounded-2xl border border-black/10 bg-white p-5 sm:p-8">
 <h2 className="mb-3 text-2xl">Request a travel quotation</h2><p className="mb-6 text-sm text-muted-foreground">Tell us your plans. Our Bengaluru team will help you confirm availability and booking details.</p>
 <form className="space-y-4" onSubmit={async e => { e.preventDefault(); if (pending) return; setError("");
 if (!value.name.trim() || !value.area.trim() || !value.projectType || !/^\+?[\d\s()-]{7,30}$/.test(value.phone.trim())) { setError("Please enter your name, valid phone number, departure city and journey."); return; }
 setPending(true); try { const client = getSupabaseClient(); if (!client) throw new Error("Unavailable");
 const result = await insertLead(client, { ...value, source: "contact", travel: value }); if (result.error) throw result.error; router.push("/thank-you");
 } catch { setError("Your enquiry could not be sent. Please try again, call us or send it on WhatsApp."); } finally { setPending(false); }
 }}><fieldset disabled={pending} className="space-y-4"><TravelLeadFields value={value} onChange={setValue} /><button type="submit" className="w-full rounded-xl bg-[#171717] px-5 py-3 text-white disabled:opacity-60">{pending ? "Sending..." : "Send enquiry"}</button></fieldset>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</form>
 <div className="mt-5 flex flex-wrap gap-4 text-sm underline"><a href={"tel:" + COMPANY.telephone}>Call {COMPANY.phone}</a><a href={getWhatsAppUrl(value.message || undefined)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div></section>;
}
