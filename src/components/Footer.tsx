"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { COMPANY, MAPS_URL } from "@/lib/company";
const logo = { src: "/travel/zikhra-travel-company-logo.webp" };

const studioLinks = [{ label: "About Us", to: "/about" }, { label: "Packages", to: "/religious/umrah-hajj/bangalore/packages" }, { label: "Destinations", to: "/religious/umrah-hajj/bangalore/destinations/makkah" }, { label: "Contact", to: "/contact" }];
const serviceLinks = [{ label: "Umrah Packages", to: "/religious/umrah-hajj/bangalore/packages/umrah" }, { label: "Hajj Enquiries", to: "/religious/umrah-hajj/bangalore/services/hajj-enquiries" }, { label: "Family Umrah", to: "/religious/umrah-hajj/bangalore/packages/family-umrah" }, { label: "Ramadan Umrah", to: "/religious/umrah-hajj/bangalore/services/ramadan-umrah" }];
const resourceLinks = [{ label: "Travel Package Guide", to: "/religious/umrah-hajj/bangalore/travel-package-guide" }, { label: "Umrah Cost", to: "/religious/umrah-hajj/bangalore/umrah-package-guide" }, { label: "Family Umrah Cost", to: "/religious/umrah-hajj/bangalore/family-umrah-package-guide" }, { label: "Travel Journal", to: "/blog" }];
const linkClass = "font-sans text-sm leading-relaxed text-[#666] transition-colors hover:text-black";

export default function Footer() {
  const pathname = usePathname() || "";
  const religious = pathname.startsWith("/religious/umrah-hajj/bangalore");
  const base = religious ? "/religious/umrah-hajj/bangalore" : "";
  const travelLinks = religious ? studioLinks.map(link => ({...link,to:link.to === "/contact" ? base + link.to : link.to})) : [{label:"About us",to:"/about"},{label:"Services",to:"/services"},{label:"Explore destinations",to:"/#destinations"},{label:"Contact",to:"/contact"}];
  const visibleResources = religious ? resourceLinks : [{label:"Travel journal",to:"/blog"},{label:"Plan your journey",to:"/contact"},{label:"About Zikhra",to:"/about"},{label:"Travel services",to:"/services"}];
  const agencyLinks = [{label:"Domestic holidays",to:"/contact?journey=Domestic+holidays"},{label:"International holidays",to:"/contact?journey=International+holidays"},{label:"Corporate travel",to:"/contact?journey=Corporate+travel"},{label:"Flight tickets",to:"/travel-essentials/flight-tickets"},{label:"Visa assistance",to:"/travel-essentials/visa-assistance"},{label:"Hotels & transfers",to:"/travel-essentials"}];
  return (
    <footer data-footer={religious ? "religious" : "agency"} className="bg-[#f3f3f1] px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white px-6 py-10 shadow-[0_16px_45px_rgba(0,0,0,0.06)] sm:px-10 sm:py-12 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.65fr_0.75fr_0.9fr_0.9fr] lg:gap-10">
          <div className="max-w-sm">
            <Link prefetch={false} href="/" className="inline-block"><img src={logo.src} alt="Zikhra - The Travel Company, Bangalore" width={1080} height={410} className="h-auto w-[190px] max-w-full" /></Link>
            <p className="mt-6 font-sans text-sm leading-7 text-[#5e5e5e]"><><a href={`tel:${COMPANY.telephone}`} className="underline">{COMPANY.phone}</a><br /><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{COMPANY.address}</a></></p>

            <nav aria-label="Follow Zikhra on social media" className="mt-5 flex items-center gap-3">
              <a href="https://www.instagram.com/zikhratours/" target="_blank" rel="noopener noreferrer" aria-label="Zikhra on Instagram" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#5e5e5e] transition-colors hover:border-[#b89b60] hover:bg-[#f7f4ed] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b89b60] focus-visible:ring-offset-2">
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/people/Zikhra/61597409756853/" target="_blank" rel="noopener noreferrer" aria-label="Zikhra on Facebook" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#5e5e5e] transition-colors hover:border-[#b89b60] hover:bg-[#f7f4ed] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b89b60] focus-visible:ring-offset-2">
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/company/zikhra/" target="_blank" rel="noopener noreferrer" aria-label="Zikhra on LinkedIn" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#5e5e5e] transition-colors hover:border-[#b89b60] hover:bg-[#f7f4ed] hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b89b60] focus-visible:ring-offset-2">
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </nav>
          </div>
          <FooterColumn title="Travel" links={travelLinks} />
          <div>
            <FooterColumn title="Services" links={religious ? serviceLinks : agencyLinks} />
            <Link prefetch={false} href={religious ? "/religious/umrah-hajj/bangalore/services" : "/services"} className="mt-6 inline-flex rounded-lg bg-[#171717] px-4 py-3 font-sans text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-black">Explore more services</Link>
          </div>
          <div>
            <Link prefetch={false} href="/events" className="mb-5 inline-flex font-sans text-sm font-medium text-[#171717] hover:underline">Zikhra Events</Link>
            <Link prefetch={false} href="/catering" className="mb-5 flex font-sans text-sm font-medium text-[#171717] hover:underline">Zikhra Catering</Link>
            <Link prefetch={false} href="/lifestyle" className="mb-5 flex font-sans text-sm font-medium text-[#171717] hover:underline">Zikhra Lifestyle</Link>
            <h4 className="mb-5 font-sans text-sm font-medium text-[#171717]">Resources</h4>
            <ul className="space-y-3">{visibleResources.map((link) => <li key={link.label}><Link prefetch={false} href={link.to} className={linkClass}>{link.label}</Link></li>)}</ul>
          </div>
        </div>
        <div className="my-10 h-px bg-black/10" />
        <div className="flex flex-col gap-4 font-sans text-xs text-[#777] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zikhra Tours & Travels. All rights reserved.</p>
          <div className="hide-scrollbar flex min-w-0 shrink-0 flex-nowrap gap-4 overflow-x-auto whitespace-nowrap pb-1 text-[11px] sm:gap-6 sm:text-xs"><Link prefetch={false} href="/blog" className="hover:text-black">Blog</Link><Link prefetch={false} href="/privacy" className="hover:text-black">Privacy Policy</Link><Link prefetch={false} href="/terms" className="hover:text-black">Terms & Conditions</Link><Link prefetch={false} href={base + "/contact"} className="hover:text-black">Contact</Link></div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return <div><h4 className="mb-5 font-sans text-sm font-medium text-[#171717]">{title}</h4><ul className="space-y-3">{links.map((link) => <li key={link.label}><Link prefetch={false} href={link.to} className={linkClass}>{link.label}</Link></li>)}</ul></div>;
}

