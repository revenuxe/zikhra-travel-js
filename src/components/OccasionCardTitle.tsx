"use client";

import { useEffect, useRef } from "react";

export default function OccasionCardTitle({ children, as: Tag = "h3" }: { children: string; as?: "h3" | "h4" }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    let previousWidth = -1;
    let active = true;

    const fit = (force = false) => {
      if (!active) return;
      const width = element.clientWidth;
      if (!width || (!force && width === previousWidth)) return;
      previousWidth = width;
      element.style.removeProperty("font-size");
      const baseSize = parseFloat(getComputedStyle(element).fontSize);
      const range = document.createRange();
      range.selectNodeContents(element);
      const textWidth = Math.max(range.getBoundingClientRect().width, element.scrollWidth);
      if (textWidth > width) {
        element.style.fontSize = `${Math.floor(baseSize * (width - 1) / textWidth * 100) / 100}px`;
      }
    };

    const observer = new ResizeObserver(() => fit());
    observer.observe(element);
    fit(true);
    const fontsLoaded = () => fit(true);
    document.fonts.ready.then(fontsLoaded);
    document.fonts.addEventListener("loadingdone", fontsLoaded);
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fontsLoaded);
    };
  }, [children]);

  return <Tag ref={heading} className="events-card-title" title={children}>{children}</Tag>;
}
