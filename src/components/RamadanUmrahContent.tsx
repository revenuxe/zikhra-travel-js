import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const enquiry = "/religious/umrah-hajj/bangalore/contact?journey=Ramadan+Umrah#enquiry";
const faqs = [
  { question: "Can I enquire for the first weeks or the last ten nights?", answer: "Yes. Tell us which part of Ramadan you prefer, your travel window and your intended length of stay. We will discuss suitable options and confirm dates and availability in your quotation." },
  { question: "Can I request a hotel close to the Haram?", answer: "Share your preferred location, room type and budget. Ask us to confirm the named hotel, distance, access and transport arrangements before booking, especially if you are travelling with children or older family members." },
  { question: "Are suhoor and iftar included?", answer: "Meal arrangements depend on the hotel and package. Your quotation should specify whether suhoor, iftar or other meals are included, along with any additional charges." },
  { question: "What determines the cost of Ramadan Umrah?", answer: "Travel dates, flights, length of stay, hotel location, room sharing and transport all affect the price. Request a written quotation for your group, including child and infant fares, inclusions, exclusions and cancellation terms." },
];

export default function RamadanUmrahContent() {
  return <div className="space-y-5">
    <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9" aria-labelledby="ramadan-planning">
      <p className="text-xs uppercase tracking-[0.2em] text-[#806637]">Ramadan Umrah from Bangalore</p>
      <h2 id="ramadan-planning" className="mt-3 font-display text-3xl sm:text-4xl">Make room for worship. Plan the details with us.</h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-black/65">Plan your time in Makkah and Madinah around the days that matter to you. Whether you know it as Ramadan or Ramzan Umrah, start with your preferred dates, the people travelling with you and the comfort you need throughout your stay.</p>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-black/65">Discuss an early Ramadan journey, the last ten nights or a longer stay. Hotel availability, flight schedules and prices vary by travel period; your individual quotation confirms the arrangements.</p>
      <div className="mt-6 flex flex-wrap gap-3"><Link href={enquiry} className="inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 text-sm text-white">Plan my Ramadan Umrah<ArrowUpRight size={16} /></Link><a href={getWhatsAppUrl("Assalamu alaikum, I would like to enquire about Ramadan Umrah from Bangalore. Please help me compare dates, hotels, room sharing and a quotation for my family.")} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-black/20 px-5 py-3 text-sm">Discuss on WhatsApp</a></div>
    </section>
    <section className="rounded-3xl bg-[#ede8dd] p-6 sm:p-9" aria-labelledby="ramadan-details">
      <h2 id="ramadan-details" className="font-display text-3xl">A stay shaped around your needs</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{[
        ["Your Ramadan travel window", "Discuss your preferred weeks, number of nights in each city and whether your return needs to fit family or work commitments."],
        ["Hotels and room sharing", "Compare hotel locations, room occupancy and walking or transfer arrangements with your budget and mobility needs in mind."],
        ["Suhoor, iftar and daily comfort", "Clarify meal plans and timings, and share any dietary or family requirements when requesting your itinerary."],
        ["Flights and transfers", "Review departure city, flight routing, baggage and airport or intercity transfers together before confirming your booking."],
      ].map(([title, text]) => <div key={title} className="rounded-2xl bg-white/80 p-5"><h3 className="text-base font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-black/65">{text}</p></div>)}</div>
    </section>
    <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9" aria-labelledby="ramadan-steps">
      <h2 id="ramadan-steps" className="font-display text-3xl">From your first enquiry to a clear travel plan</h2>
      <ol className="mt-6 grid gap-6 sm:grid-cols-3">{[
        ["Share your plans", "Send your departure city, dates, traveller ages, room preference and approximate budget."],
        ["Compare the details", "Review proposed hotels, flights, meals and transfers, with inclusions and exclusions in writing."],
        ["Confirm and prepare", "Check availability, document requirements, payment and cancellation terms before proceeding."],
      ].map(([title, text], index) => <li key={title}><span className="text-xs text-[#806637]">0{index + 1}</span><h3 className="mt-2 font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-black/65">{text}</p></li>)}</ol>
    </section>
    <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-9" aria-labelledby="ramadan-faqs"><h2 id="ramadan-faqs" className="font-display text-3xl">Your Ramadan Umrah questions</h2><div className="mt-5 divide-y divide-black/10">{faqs.map(faq => <details key={faq.question} className="py-4"><summary className="cursor-pointer text-sm font-medium">{faq.question}</summary><p className="mt-3 text-sm leading-7 text-black/65">{faq.answer}</p></details>)}</div></section>
    <section className="rounded-3xl bg-[#171717] p-6 text-white sm:p-9"><h2 className="font-display text-3xl">Start planning your Ramadan journey</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">A few details help us prepare a useful quotation for you and your family.</p><ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">{["Preferred dates and departure city", "Adults, children and older travellers", "Room sharing and hotel preferences", "Budget and any mobility needs"].map(item => <li key={item} className="flex gap-2"><Check size={16} className="shrink-0 text-[#d5bc87]" />{item}</li>)}</ul><Link href={enquiry} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ede8dd] px-5 py-3 text-sm font-medium text-[#171717]">Request a Ramadan quotation<ArrowUpRight size={16} /></Link></section>
  </div>;
}
