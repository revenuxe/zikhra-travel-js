import type { Metadata } from "next";
import EventsHome from "@/components/EventsHome";
import { pageOpenGraph, seoTitle, twitterSummaryLarge } from "@/lib/seo";

const title = "Event Planners in Bangalore | Zikhra Events";
const description = "Plan birthdays, weddings, Haldi, anniversaries and corporate events with Zikhra Events in Bangalore. Share your ideas and get a personalised event planning quote.";
const image = "/events/celebration-hero.webp";

export const metadata: Metadata = {
  title: seoTitle(title), description,
  alternates: { canonical: "/events" },
  openGraph: pageOpenGraph({ title, description, path: "/events", imageUrl: image, imageAlt: "An elegant celebration setting" }),
  twitter: twitterSummaryLarge(title, description, image),
};

export default function EventsPage() { return <EventsHome />; }
