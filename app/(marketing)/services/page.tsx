import type { Metadata } from "next";
import AgencyPage from "@/components/AgencyPage";
import SeoJsonLd from "@/components/SeoJsonLd";
import { seoTitle, pageOpenGraph, twitterSummaryLarge, DEFAULT_OG_IMAGE_PATH, breadcrumbSchema, toJsonLd } from "@/lib/seo";
const title="Travel Services in Bangalore | Holidays & Umrah | Zikhra";
const description="Explore domestic holidays, international trips, Umrah, corporate travel, flights and visa assistance with Zikhra in Bangalore. Request a personalised quote.";
export const metadata: Metadata={title:seoTitle(title),description,alternates:{canonical:"/services"},openGraph:pageOpenGraph({title,description,path:"/services"}),twitter:twitterSummaryLarge(title,description,DEFAULT_OG_IMAGE_PATH)};
export default function Page(){return <><SeoJsonLd id="agency-services-breadcrumb" json={toJsonLd(breadcrumbSchema([{name:"Home",path:"/"},{name:"Services",path:"/services"}]))}/><AgencyPage /></>}
