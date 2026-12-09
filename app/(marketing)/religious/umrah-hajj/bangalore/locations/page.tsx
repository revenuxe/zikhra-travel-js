import { seoTitle } from "@/lib/seo";
import type { Metadata } from "next";
import LocationsView from "@/views/marketing/LocationsView";
import SeoJsonLd from "@/components/SeoJsonLd";
import { breadcrumbSchema, DEFAULT_OG_IMAGE_PATH, pageOpenGraph, toJsonLd, twitterSummaryLarge } from "@/lib/seo";

const title = "Travel Planning Locations in Bangalore | Zikhra Tours & Travels";
const description = "Explore Zikhra travel planning services across Koramangala, Indiranagar, Whitefield, HSR Layout, Jayanagar, Sarjapur Road, Electronic City, Hebbal, JP Nagar, and Bellandur.";

export const metadata: Metadata = { title: seoTitle(title), description, alternates: { canonical: "/religious/umrah-hajj/bangalore/locations" }, openGraph: pageOpenGraph({ title, description, path: "/religious/umrah-hajj/bangalore/locations", imageUrl: DEFAULT_OG_IMAGE_PATH, imageAlt: "Travel enquiries across Bangalore" }), twitter: twitterSummaryLarge(title, description, DEFAULT_OG_IMAGE_PATH) };

export default function LocationsPage() { return <><SeoJsonLd id="locations-breadcrumb" json={toJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Bangalore", path: "/religious/umrah-hajj/bangalore" }, { name: "Locations", path: "/religious/umrah-hajj/bangalore/locations" }]))} /><LocationsView /></>; }
