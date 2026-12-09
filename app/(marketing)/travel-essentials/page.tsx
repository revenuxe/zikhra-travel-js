import type { Metadata } from "next";
import { TravelEssentialsHub } from "@/components/TravelEssentialsPages";
import SeoJsonLd from "@/components/SeoJsonLd";
import { breadcrumbSchema, pageOpenGraph, seoTitle, serviceCatalogSchema, toJsonLd, twitterSummaryLarge } from "@/lib/seo";
import { essentialsBase, travelEssentials } from "@/lib/travel-essentials";

const title = "Travel Essentials | Visa, Flight Tickets, Hotels & Transfers | Zikhra";
const description = "Plan your flights, visa assistance, hotel stays and airport transfers with Zikhra in Bangalore. Explore each service and request a personalised quotation.";
export const metadata: Metadata = {
  title: seoTitle(title), description, alternates: { canonical: essentialsBase },
  openGraph: pageOpenGraph({ title, description, path: essentialsBase, imageUrl: travelEssentials[1].image, imageAlt: travelEssentials[1].imageAlt }),
  twitter: twitterSummaryLarge(title, description, travelEssentials[1].image),
};
export default function Page() {
  return <><SeoJsonLd id="essentials-breadcrumb" json={toJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Travel essentials", path: essentialsBase }]))}/><SeoJsonLd id="essentials-services" json={toJsonLd(serviceCatalogSchema(travelEssentials.map(service => ({ name: service.name, description: service.description, path: `${essentialsBase}/${service.slug}` }))))}/><TravelEssentialsHub/></>;
}
