"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Headphones, Menu, X } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function TravelHeader({ essentials = false, events = false, catering = false }: { essentials?: boolean; events?: boolean; catering?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className="th-header">
    <Link href="/" aria-label="Zikhra home"><img src="/travel/zikhra-travel-company-logo.webp" alt="Zikhra - The Travel Company" width={1080} height={410} /></Link>
    <nav id="travel-navigation" aria-label="Main navigation" className={open ? "th-nav open" : "th-nav"}>
      <Link href={catering ? "/catering#occasions" : events ? "/events#occasions" : "/services"} onClick={() => setOpen(false)}>{catering ? "Catering occasions" : events ? "Our events" : "Our services"}</Link>
      <Link href={catering ? "/catering#services" : events ? "/events#services" : "/travel-essentials"} aria-current={essentials ? "page" : undefined} onClick={() => setOpen(false)}>{catering ? "Plan your menu" : events ? "Plan an event" : "Travel essentials"}</Link>
      <Link href="/about" onClick={() => setOpen(false)}>About Zikhra</Link>
      <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
    </nav>
    <a className="th-help" href={`tel:${COMPANY.telephone}`}><Headphones size={19}/><span>{catering ? "Let's plan your catering" : events ? "Let's plan your event" : "Let's plan your trip"}<small>{COMPANY.phone}</small></span></a>
    <button ref={button} type="button" className="th-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="travel-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}
