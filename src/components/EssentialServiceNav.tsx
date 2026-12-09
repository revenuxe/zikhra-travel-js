"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { essentialIcons } from "@/components/essential-icons";
import { essentialsBase, travelEssentials, type EssentialSlug } from "@/lib/travel-essentials";

export default function EssentialServiceNav({ active }: { active: EssentialSlug }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = nav.current;
    const selected = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!row || !selected) return;
    const left = row.scrollLeft + selected.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - selected.offsetWidth) / 2;
    row.scrollTo({ left, behavior: "instant" });
  }, [active]);
  return <nav ref={nav} className="te-service-nav" aria-label="Travel essentials services">{travelEssentials.map(service => {
    const Icon = essentialIcons[service.slug];
    return <Link key={service.slug} href={`${essentialsBase}/${service.slug}`} aria-current={service.slug === active ? "page" : undefined}><Icon size={19}/><span>{service.name}</span></Link>;
  })}</nav>;
}
