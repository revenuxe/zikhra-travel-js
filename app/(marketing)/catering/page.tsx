import type { Metadata } from "next";
import CateringHome from "@/components/CateringHome";
import { pageOpenGraph, seoTitle, twitterSummaryLarge } from "@/lib/seo";

const title = "Catering Services in Bangalore | Zikhra Catering";
const description = "Explore catering services in Bangalore for Nikah, Walima, weddings, corporate lunches and birthdays. Plan your menu with Zikhra Catering and request a custom quote.";
const image = "/catering/hero.webp";

export const metadata: Metadata = {
  title: seoTitle(title), description,
  alternates: { canonical: "/catering" },
  openGraph: pageOpenGraph({ title, description, path: "/catering", imageUrl: image, imageAlt: "An Indian catering buffet with biryani, curries and breads" }),
  twitter: twitterSummaryLarge(title, description, image),
};

export default function CateringPage() { return <CateringHome />; }
