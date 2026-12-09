import { getPublicTravelCatalogue } from "@/lib/travel-cms-server";
import { seoTitle } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/views/marketing/ServiceDetailView";
import { getServiceBySlug, services } from "@/lib/services-data";
import SeoJsonLd from "@/components/SeoJsonLd";
import { applyMarketToCopy, serviceDetailPath, servicesIndexPath } from "@/lib/marketing-paths";
import {
  breadcrumbSchema,
  DEFAULT_OG_IMAGE_PATH,
  localServiceSchema,
  pageOpenGraph,
  toJsonLd,
  twitterSummaryLarge,
} from "@/lib/seo";
import { serviceSeoKeywords } from "@/lib/seo-keywords";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;
export const revalidate = 60;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  const canonicalPackages: Record<string, string> = { "umrah-packages": "umrah", "family-umrah": "family-umrah", "group-umrah": "family-umrah", "private-umrah": "private-umrah" };
  const canonicalPath = canonicalPackages[slug] ? `/religious/umrah-hajj/bangalore/packages/${canonicalPackages[slug]}` : `/religious/umrah-hajj/bangalore/services/${slug}`;
  const title = `${service.title} from Bangalore | Zikhra Tours & Travels`;
  const description = applyMarketToCopy(service.description, "bangalore").slice(0, 160);

  return {
    title: seoTitle(title),
    description,
    keywords: serviceSeoKeywords(service.title),
    alternates: { canonical: canonicalPath },
    openGraph: pageOpenGraph({
      title,
      description,
      path: canonicalPath,
      type: "article",
      imageUrl: service.image ?? DEFAULT_OG_IMAGE_PATH,
      imageAlt: `${service.title} travel planning service in Bangalore`,
    }),
    twitter: twitterSummaryLarge(title, description, service.image ?? DEFAULT_OG_IMAGE_PATH),
  };
}

export default async function BangaloreServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const packageService = ["umrah-packages", "hajj-enquiries", "family-umrah", "group-umrah", "private-umrah", "ramadan-umrah"].includes(slug);
  const catalogue = packageService ? await getPublicTravelCatalogue() : undefined;

  return (
    <>
      <SeoJsonLd
        id={`bangalore-service-breadcrumb-${slug}`}
        json={toJsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Bangalore", path: "/religious/umrah-hajj/bangalore" },
            { name: "Services", path: servicesIndexPath("bangalore") },
            { name: service.title, path: serviceDetailPath("bangalore", slug) },
          ]),
        )}
      />
      <SeoJsonLd
        id={`bangalore-service-schema-${slug}`}
        json={toJsonLd(
          localServiceSchema({
            name: `${service.title} in Bangalore`,
            description: applyMarketToCopy(service.description, "bangalore"),
            path: serviceDetailPath("bangalore", slug),
            serviceType: service.title,
          }),
        )}
      />
      <ServiceDetailView service={service} market="bangalore" initialCatalogue={catalogue} />
    </>
  );
}
