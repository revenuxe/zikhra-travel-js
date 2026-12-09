"use client";

import { useEffect, useState } from "react";

export default function EssentialMobileCta({ name }: { name: string }) {
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const form = document.getElementById("enquiry");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);
  return <div className="te-mobile-cta" hidden={formVisible}><span>{name}<small>Planned around you</small></span><a href="#enquiry" className="te-button">Enquire now</a></div>;
}
