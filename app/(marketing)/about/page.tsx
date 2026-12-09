import type { Metadata } from "next";
import AgencyPage from "@/components/AgencyPage";
import SeoJsonLd from "@/components/SeoJsonLd";
import { seoTitle, pageOpenGraph, twitterSummaryLarge, DEFAULT_OG_IMAGE_PATH, breadcrumbSchema, toJsonLd } from "@/lib/seo";
const title="About Zikhra | Travel Agency in Bangalore";
const description="Meet Zikhra Tours & Travels in Bengaluru. Explore our approach to domestic holidays, international trips, Umrah planning and corporate travel.";
export const metadata: Metadata={title:seoTitle(title),description,alternates:{canonical:"/about"},openGraph:pageOpenGraph({title,description,path:"/about"}),twitter:twitterSummaryLarge(title,description,DEFAULT_OG_IMAGE_PATH)};
export default function Page(){return <><SeoJsonLd id="agency-about-breadcrumb" json={toJsonLd(breadcrumbSchema([{name:"Home",path:"/"},{name:"About us",path:"/about"}]))}/><AgencyPage about/></>}
