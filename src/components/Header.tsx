"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const religious = pathname.startsWith("/religious/umrah-hajj/bangalore");
  const base = religious ? "/religious/umrah-hajj/bangalore" : "";
  const links = [
    { label: "About", href: base + "/about" },
    { label: "Services", href: religious ? base + "/services" : "/services" },
    ...(!religious ? [{ label: "Travel essentials", href: "/travel-essentials" }] : []),
    { label: "Contact", href: base + "/contact" },
  ];
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); } };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-xl">
    <div className="relative z-30 mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 bg-white/95 px-5 sm:h-[88px] sm:px-10 lg:px-16">
      <Link href={base || "/"} prefetch={false} aria-label={religious ? "Zikhra Umrah and Hajj home" : "Zikhra home"} className="shrink-0">
        <img src="/travel/zikhra-travel-company-logo.webp" alt="Zikhra - The Travel Company" width={1080} height={410} className="h-auto w-[150px] sm:w-[170px]" />
      </Link>
      <nav aria-label="Page navigation" className="hidden items-center gap-7 text-sm text-[#51604e] md:flex">
        {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="whitespace-nowrap py-3 transition-colors hover:text-[#1d3b2a] aria-[current=page]:text-[#1d3b2a]">{link.label}</Link>)}
        {religious && <Link href="/" className="ml-1 inline-flex items-center gap-2 whitespace-nowrap border-l border-black/10 py-2 pl-7 text-xs text-[#78806e]">All travel <ArrowUpRight size={14}/></Link>}
      </nav>
      <button ref={menuButton} type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="page-mobile-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#dfe5da] text-[#2b4635] transition-colors hover:bg-[#f1f5ec] md:hidden">
        {open ? <X size={20} strokeWidth={1.6}/> : <Menu size={20} strokeWidth={1.6}/>}
      </button>
    </div>
    {open && <><button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} tabIndex={-1} className="fixed inset-x-0 top-[76px] z-10 h-screen bg-black/20 sm:top-[88px] md:hidden"/>
      <nav id="page-mobile-navigation" aria-label="Mobile page navigation" className="absolute inset-x-3 top-[calc(100%+8px)] z-20 rounded-2xl border border-[#e2e8db] bg-white p-3 shadow-[0_18px_50px_#1e3b2420] md:hidden">
        <p className="px-3 pb-2 pt-2 text-[9px] uppercase tracking-[.18em] text-[#7d8975]">{religious ? "UMRAH & HAJJ" : "EXPLORE ZIKHRA"}</p>
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined} className="flex min-h-12 items-center justify-between rounded-xl px-3 text-sm text-[#354c37] hover:bg-[#f2f5ed] aria-[current=page]:bg-[#f2f5ed]">{link.label}<ArrowUpRight size={15} className="text-[#93a087]"/></Link>)}
        {religious && <Link href="/" onClick={() => setOpen(false)} className="mt-2 flex min-h-12 items-center justify-between border-t border-[#e7ecdf] px-3 text-xs text-[#77816d]">Explore all travel services<ArrowUpRight size={15}/></Link>}
      </nav>
    </>}
  </header>;
}
