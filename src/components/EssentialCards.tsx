"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { essentialsBase, travelEssentials } from "@/lib/travel-essentials";

const badges = { "visa-assistance": "Your next stamp", "flight-tickets": "Find your way there", "hotel-booking": "Stay a little longer", "airport-transfers": "Arrive at ease" };

export function EssentialCards({ exclude }: { exclude?: string }) {
  const [saved, setSaved] = useState<string[]>([]);
  return <><div className="te-cards">{travelEssentials.filter(service => service.slug !== exclude).map(service => <article key={service.slug} className="te-service-card">
    <div className="te-card-image"><img src={service.image.replace("-1600.webp", "-800.webp")} alt={service.imageAlt} width={800} height={600} loading="lazy" style={{ objectPosition: service.position }}/></div>
    <span className="te-card-badge">{badges[service.slug]}</span>
    <button type="button" className="te-card-save" aria-label={`${saved.includes(service.slug) ? "Unsave" : "Save"} ${service.name}`} aria-pressed={saved.includes(service.slug)} onClick={() => setSaved(previous => previous.includes(service.slug) ? previous.filter(slug => slug !== service.slug) : [...previous, service.slug])}><Heart size={19} strokeWidth={1.6} fill={saved.includes(service.slug) ? "currentColor" : "none"}/></button>
    <div className="te-card-content"><span className="te-kicker">{service.label}</span><h3>{service.name}</h3><p>{service.short}</p><Link href={`${essentialsBase}/${service.slug}`} className="te-card-cta"><span>{service.cta}</span><span className="te-card-arrow" aria-hidden="true"><ArrowUpRight size={18}/></span></Link></div>
  </article>)}</div><p className="sr-only" role="status">{saved.length ? `Saved for this visit: ${travelEssentials.filter(service => saved.includes(service.slug)).map(service => service.name).join(", ")}` : ""}</p></>;
}

