import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import whatsappIcon from "@/assets/whatsapp.svg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import ContactForm from "@/components/ContactForm";
import { COMPANY, MAPS_URL } from "@/lib/company";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function Contact({ religious = false }: { religious?: boolean }) {
  return <div className="min-h-screen bg-[#f7f7f4] text-[#171717]">
    <Header />
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <div className="mb-7 max-w-2xl sm:mb-10">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8b713e]">Let us plan your journey</p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">Contact Zikhra Tours &amp; Travels in Bengaluru</h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-[#666]">{religious ? "Tell us about your Umrah plans or Hajj enquiry. Our team will help you explore the next steps." : "Holidays, pilgrimages, business trips or the details in between. Choose a service and tell us where you want to go."}</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <aside aria-label="Contact our Bengaluru team" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <a href={"tel:" + COMPANY.telephone} className="group rounded-2xl border border-black/10 bg-white p-4 transition-colors hover:border-[#b89b60] sm:p-5">
              <div className="mb-5 flex items-center justify-between"><Phone size={20} className="text-[#8b713e]" /><ArrowUpRight size={16} className="text-[#888]" /></div>
              <p className="text-sm font-medium">Call our team</p><p className="mt-1 text-xs text-[#666]">{COMPANY.phone}</p>
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-[#1f7a5a] p-4 text-white transition-colors hover:bg-[#176448] sm:p-5">
              <div className="mb-5 flex items-center justify-between"><img src={whatsappIcon.src} alt="" aria-hidden="true" width={24} height={24} className="h-6 w-6 shrink-0 brightness-0 invert" /><ArrowUpRight size={16} /></div>
              <p className="text-sm font-medium">WhatsApp us</p><p className="mt-1 text-xs text-white/80">Discuss your travel plans</p>
            </a>
          </div>
          <section className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="flex items-center gap-3 border-b border-black/5 bg-[#f0ece3] px-5 py-4"><MapPin size={20} className="shrink-0 text-[#8b713e]" /><div><h2 className="text-sm font-medium">Visit us in HBR Layout</h2><p className="mt-1 text-xs text-[#777]">Nagavara / Bengaluru</p></div></div>
            <div className="p-5"><address className="text-sm not-italic leading-6 text-[#666]"><span className="mb-2 block font-medium text-[#171717]">{COMPANY.name}</span>{COMPANY.address}</address>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-full border border-black/15 px-5 text-xs font-medium transition-colors hover:bg-[#f7f7f4]">Get directions<ArrowUpRight size={15} /></a>
              <p className="mt-4 text-xs leading-5 text-[#777]">Please call ahead to arrange your visit.</p>
            </div>
          </section>
          <p className="px-1 text-xs leading-5 text-[#777]">Serving HBR Layout, HRBR Layout, Nagavara, Hebbal, RT Nagar and travellers across Bengaluru.</p>
        </aside>
        <ContactForm scope={religious ? "religious" : "agency"} />
      </div>
    </main>
    <Footer /><BottomNav />
  </div>;
}
