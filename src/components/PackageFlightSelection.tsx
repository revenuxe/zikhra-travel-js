"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Users } from "lucide-react";
import type { FlightOption } from "@/lib/travel-cms-model";
const money = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const dateLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export function DepartureOption({ date, seats }: { date: string; seats?: number }) {
  return <span className="!flex w-full min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 pr-2 text-left"><span className="whitespace-nowrap">{dateLabel(date)}</span>{seats !== undefined && <span className={"inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium " + (seats === 0 ? "bg-black/5 text-black/60" : "bg-emerald-50 text-emerald-800")}><Users size={13} aria-hidden="true" />{seats === 0 ? "Sold out" : seats + (seats === 1 ? " seat available" : " seats available")}</span>}</span>;
}
export function FlightOptions({ options, selected, onSelect, layout = "scroll" }: { options: FlightOption[]; selected: string; onSelect: (id: string) => void; layout?: "scroll" | "grid" }) {
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const update = () => setEdges({ left: element.scrollLeft > 2, right: element.scrollWidth - element.clientWidth - element.scrollLeft > 2 });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, [options.length]);
  return <div className="relative mb-3 w-full min-w-0 max-w-full">
    <div ref={row} className={layout === "grid" ? `grid min-w-0 gap-2 ${options.length > 1 ? "grid-cols-2" : "grid-cols-1"}` : "hide-scrollbar flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto"} aria-label="Airline options">
      {options.map(o => <button key={o.id} aria-pressed={selected === o.id} onClick={event => { onSelect(o.id); if(layout === "scroll") event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" }); }} className={`${layout === "grid" ? "min-w-0" : "min-w-[160px] flex-1 shrink-0 snap-start"} rounded-xl border px-3 py-3 text-left ${selected === o.id ? "border-[#b59a62] bg-[#f3efe6]" : "border-black/10"}`}><span className="flex items-start justify-between gap-1 break-words text-xs">{o.airline}{selected === o.id && <Check size={13} className="shrink-0" />}</span><span className="mt-1 block text-sm font-semibold">{money(o.rate)}</span></button>)}
    </div>
    {layout === "scroll" && edges.left && <div className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center bg-gradient-to-r from-white to-transparent"><button aria-label="Previous flight options" onClick={() => row.current?.scrollBy({ left: -180, behavior: "smooth" })} className="pointer-events-auto -ml-2 rounded-full border border-black/10 bg-white p-1.5 shadow-sm"><ChevronLeft size={14} /></button></div>}
    {layout === "scroll" && edges.right && <div className="pointer-events-none absolute inset-y-0 right-0 flex w-10 items-center justify-end bg-gradient-to-l from-white to-transparent"><button aria-label="More flight options" onClick={() => row.current?.scrollBy({ left: 180, behavior: "smooth" })} className="pointer-events-auto -mr-2 rounded-full border border-black/10 bg-white p-1.5 shadow-sm"><ChevronRight size={14} /></button></div>}
  </div>;
}
