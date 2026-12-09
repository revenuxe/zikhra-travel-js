const contactDescription = "Contact Zikhra for Umrah & Hajj in HBR Layout, Nagavara, Bengaluru. Call +91 9886285028 for Umrah packages, Hajj enquiries and travel quotations.";
import { seoTitle } from "@/lib/seo";
import type { Metadata } from "next";
import Contact from "@/legacy-pages/Contact";
import SeoJsonLd from "@/components/SeoJsonLd";
import { breadcrumbSchema, DEFAULT_OG_IMAGE_PATH, localBusinessSchema, pageOpenGraph, toJsonLd, twitterSummaryLarge } from "@/lib/seo";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: seoTitle("Contact Zikhra for Umrah & Hajj"),
  description:
    contactDescription,
  alternates: { canonical: "/religious/umrah-hajj/bangalore/contact" },
  openGraph: pageOpenGraph({
    title: "Contact Zikhra for Umrah & Hajj",
    description: contactDescription,
    path: "/religious/umrah-hajj/bangalore/contact",
    imageUrl: DEFAULT_OG_IMAGE_PATH,
    imageAlt: "Zikhra Tours & Travels, Bangalore",
  }),
  twitter: twitterSummaryLarge(
    "Contact Zikhra for Umrah & Hajj",
    contactDescription,
    DEFAULT_OG_IMAGE_PATH,
  ),
};

export default function ContactRoute() {
  return (
    <>
      <SeoJsonLd
        id="contact-breadcrumb-schema"
        json={toJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/religious/umrah-hajj/bangalore/contact" }]))}
      />
      <SeoJsonLd id="contact-business-schema" json={toJsonLd(localBusinessSchema())} />
      <Contact religious />
    </>
  );
}

