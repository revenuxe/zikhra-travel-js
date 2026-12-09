import type { MarketId } from "@/lib/market-types";

/** Keep shared marketing copy normalised for the Bangalore-only site. */
export function applyMarketToCopy(text: string, market: MarketId): string {
  void market;
  return text
    .replace(/\bBangalore\b/g, "Bangalore")
    .replace(/\bbangalore\b/g, "Bangalore")
    .replace(/\bKarnataka\b/g, "Karnataka")
    .replace(/\bkarnataka\b/g, "Karnataka");
}

export function servicesIndexPath(market: MarketId): string {
  void market;
  return "/religious/umrah-hajj/bangalore/services";
}

export function serviceDetailPath(market: MarketId, slug: string): string {
  const packageServices: Record<string,string> = { "umrah-packages": "umrah", "family-umrah": "family-umrah", "group-umrah": "family-umrah", "private-umrah": "private-umrah" };
  return packageServices[slug] ? projectTypeDetailPath(market, packageServices[slug]) : `${servicesIndexPath(market)}/${slug}`;
}

export function projectTypeDetailPath(market: MarketId, slug: string): string {
  void market;
  return `/religious/umrah-hajj/bangalore/packages/${slug === "group-umrah" ? "family-umrah" : slug}`;
}

export function portfolioDetailPath(market: MarketId, slug: string): string {
  void market;
  return `/religious/umrah-hajj/bangalore/destinations/${slug}`;
}

export function projectsIndexPath(market: MarketId): string {
  void market;
  return "/religious/umrah-hajj/bangalore/journeys";
}

export function projectDetailPath(market: MarketId, slug: string): string {
  void market;
  return `/religious/umrah-hajj/bangalore/journeys/${slug}`;
}

export function cityLabel(market: MarketId): string {
  void market;
  return "Bangalore";
}

export function cityLabelSeo(market: MarketId): string {
  void market;
  return "Bangalore";
}

export function backHubPath(market: MarketId): string {
  void market;
  return "/religious/umrah-hajj/bangalore";
}
