import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import ContactForm from "@/components/ContactForm";
import { COMPANY, MAPS_URL } from "@/lib/company";
import { getWhatsAppUrl } from "@/lib/whatsapp";
export default function Contact() { return <div className="min-h-screen bg-background"><Header /><main className="px-5 pb-16 pt-32"><h1 className="mb-6 text-center text-3xl">Contact Zikhra Tours &amp; Travels in Bengaluru</h1>
<section className="mx-auto mb-8 max-w-2xl space-y-4 text-sm leading-7"><p>Plan your Umrah journey, discuss Hajj enquiries or request a family travel quotation with our team in HBR Layout, Nagavara. We assist travellers across Bengaluru, including HRBR Layout, Hebbal and RT Nagar.</p>
<address className="not-italic"><strong>{COMPANY.name}</strong><br />{COMPANY.address}<br /><a className="underline" href={"tel:" + COMPANY.telephone}>{COMPANY.phone}</a></address>
<div className="flex flex-wrap gap-5 underline"><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get directions</a><a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div><p>Call ahead to arrange an office visit. Package prices, departures and booking availability are confirmed in your written quotation.</p></section><ContactForm /></main><Footer /><BottomNav /></div>; }
