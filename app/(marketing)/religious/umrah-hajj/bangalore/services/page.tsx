import { seoTitle } from "@/lib/seo";
import type { Metadata } from "next";
import ServicesView from "@/views/marketing/ServicesView";
import SeoJsonLd from "@/components/SeoJsonLd";
import {
  breadcrumbSchema,
  DEFAULT_OG_IMAGE_PATH,
  pageOpenGraph,
  serviceCatalogSchema,
  toJsonLd,
  twitterSummaryLarge,
  webPageSchema,
} from "@/lib/seo";
import { services } from "@/lib/services-data";
import { BANGALORE_CORE_KEYWORDS, BANGALORE_SERVICE_KEYWORDS, uniqueKeywords } from "@/lib/seo-keywords";

export const dynamic = "force-static";
export const revalidate = 86400;

const title = "Umrah & Travel Services from Bangalore | Zikhra";
const description =
  "Premium Umrah journeys, Hajj enquiries, family travel, and Ramadan travel in Bangalore, including Koramangala, Whitefield, Indiranagar, HSR, and across the city.";

export const metadata: Metadata = {
  title: seoTitle(title),
  description,
  keywords: uniqueKeywords(BANGALORE_CORE_KEYWORDS, BANGALORE_SERVICE_KEYWORDS),
  alternates: { canonical: "/religious/umrah-hajj/bangalore/services" },
  openGraph: pageOpenGraph({
    title,
    description,
    path: "/religious/umrah-hajj/bangalore/services",
    imageUrl: DEFAULT_OG_IMAGE_PATH,
    imageAlt: "Zikhra premium travel planning services in Bangalore",
  }),
  twitter: twitterSummaryLarge(title, description, DEFAULT_OG_IMAGE_PATH),
};

export default function BangaloreServicesPage() {
  return (
    <>
      <SeoJsonLd
        id="bangalore-services-breadcrumb"
        json={toJsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Bangalore", path: "/religious/umrah-hajj/bangalore" },
            { name: "Services", path: "/religious/umrah-hajj/bangalore/services" },
          ]),
        )}
      />
      <SeoJsonLd
        id="bangalore-services-webpage"
        json={toJsonLd(
          webPageSchema({
            name: title,
            description,
            path: "/religious/umrah-hajj/bangalore/services",
            keywords: uniqueKeywords(BANGALORE_CORE_KEYWORDS, BANGALORE_SERVICE_KEYWORDS),
          }),
        )}
      />
      <SeoJsonLd
        id="bangalore-services-catalog"
        json={toJsonLd(
          serviceCatalogSchema(
            services.map((service) => ({
              name: `${service.title} in Bangalore`,
              description: service.description,
              path: `/religious/umrah-hajj/bangalore/services/${service.id}`,
            })),
          ),
        )}
      />
      <ServicesView market="bangalore" />
    </>
  );
}
