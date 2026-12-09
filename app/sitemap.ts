import type { MetadataRoute } from "next";
import { services } from "@/lib/services-data";
import { projects } from "@/lib/projects-data";
import { bangaloreAreas } from "@/lib/bangalore-areas-data";
import { portfolioItems } from "@/lib/portfolio-data";
import { projectTypes } from "@/lib/project-types-data";
import { absoluteUrl } from "@/lib/seo";
import { getPublicTravelCatalogue } from "@/lib/travel-cms-server";
import { localBlogPosts } from "@/lib/local-blog-posts";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/religious/umrah-hajj",
    "/religious/umrah-hajj/about",
    "/religious/umrah-hajj/contact",
    "/contact",
    "/religious/umrah-hajj/travel-package-guide",
    "/religious/umrah-hajj/umrah-package-guide",
    "/religious/umrah-hajj/family-umrah-package-guide",
    "/blog",
    "/terms",
    "/privacy",
    "/religious/umrah-hajj/locations",
    "/religious/umrah-hajj/journeys",
    "/religious/umrah-hajj/packages",
  ];

  const catalogue = await getPublicTravelCatalogue();
  const contentUpdated = new Date("2026-12-07T00:00:00Z");
  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route || "/"),
      lastModified: contentUpdated,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : route === "/religious/umrah-hajj" ? 0.9 : 0.8,
    })),
    ...bangaloreAreas.map((a) => ({
      url: absoluteUrl(`/religious/umrah-hajj/${a.slug}`),
      lastModified: contentUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    })),
    {
      url: absoluteUrl("/religious/umrah-hajj/services"),
      lastModified: contentUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    ...services.filter(s => !["umrah-packages", "family-umrah", "group-umrah", "private-umrah"].includes(s.id)).map((s) => ({
      url: absoluteUrl(`/religious/umrah-hajj/services/${s.id}`),
      lastModified: contentUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.87,
    })),
    ...(catalogue?.packages || []).map(pkg => ({ url: absoluteUrl(`/religious/umrah-hajj/packages/${pkg.slug}`), lastModified: new Date(pkg.updated_at), changeFrequency: "weekly" as const, priority: 0.85 })),
    ...projectTypes.filter(p => p.slug !== "group-umrah").map((p) => ({
      url: absoluteUrl(`/religious/umrah-hajj/packages/${p.slug}`),
      lastModified: contentUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...portfolioItems.map((p) => ({
      url: absoluteUrl(`/religious/umrah-hajj/destinations/${p.slug}`),
      lastModified: contentUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.84,
    })),
    ...projects.map((p) => ({
      url: absoluteUrl(`/religious/umrah-hajj/journeys/${p.slug}`),
      lastModified: contentUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.84,
    })),
    ...localBlogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.publishedAt ? new Date(post.publishedAt) : contentUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
  ];
}

