import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EssentialServiceLanding } from "@/components/TravelEssentialsPages";
import SeoJsonLd from "@/components/SeoJsonLd";
import { breadcrumbSchema, faqPageSchema, localServiceSchema, pageOpenGraph, seoTitle, toJsonLd, twitterSummaryLarge } from "@/lib/seo";
import { essentialsBase, getEssentialService, travelEssentials } from "@/lib/travel-essentials";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return travelEssentials.map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getEssentialService((await params).slug);
  if (!service) return { title: "Service not found" };
  const title = `${service.name} in Bangalore | Zikhra`;
  const path = `${essentialsBase}/${service.slug}`;
  return { title: seoTitle(title), description: service.description, alternates: { canonical: path }, openGraph: pageOpenGraph({ title, description: service.description, path, imageUrl: service.image, imageAlt: service.imageAlt }), twitter: twitterSummaryLarge(title, service.description, service.image) };
}
export default async function Page({ params }: Props) {
  const service = getEssentialService((await params).slug);
  if (!service) notFound();
  const path = `${essentialsBase}/${service.slug}`;
  return <><SeoJsonLd id="essential-breadcrumb" json={toJsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Travel essentials", path: essentialsBase }, { name: service.name, path }]))}/><SeoJsonLd id="essential-service" json={toJsonLd(localServiceSchema({ name: service.name, description: service.description, path, serviceType: service.name, areaServed: ["Bangalore", "Bengaluru"] }))}/><SeoJsonLd id="essential-faq" json={toJsonLd(faqPageSchema(service.faqs.map(faq => ({ q: faq.question, a: faq.answer }))))}/><EssentialServiceLanding service={service}/></>;
}
