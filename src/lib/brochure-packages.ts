import type { Database } from "@/integrations/supabase/types";

type PackageInsert = Database['public']['Tables']['travel_packages']['Insert'];

// Transcribed from the supplied brochure. Dates and seat counts are intentionally unset.
const tiers = [
  { slug: 'zikhra-serenity-umrah-14-days', name: 'Zikhra Serenity Umrah', rate: 85313, makkah: 1800, madinah: 1950, flight: 'Connecting / direct flight', baggage: 'Departure: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.', shuttle: true, laundry: false, image: 'makkah' },
  { slug: 'zikhra-harmony-umrah-14-days', name: 'Zikhra Harmony Umrah', rate: 95313, makkah: 900, madinah: 500, flight: 'Connecting / direct flight', baggage: 'Departure: 20 kg checked + 5 kg cabin. Arrival: 20 kg + 20 kg checked + 5 kg cabin.', shuttle: false, laundry: true, image: 'madinah' },
  { slug: 'zikhra-radiance-umrah-14-days', name: 'Zikhra Radiance Umrah', rate: 105313, makkah: 550, madinah: 300, flight: 'Direct flight', baggage: 'Departure and arrival: 30 kg checked + 7 kg cabin.', shuttle: false, laundry: true, image: 'makkah' },
  { slug: 'zikhra-signature-umrah-14-days', name: 'Zikhra Signature Umrah', rate: 125313, makkah: 350, madinah: 150, flight: 'Saudia', baggage: 'Departure: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.', shuttle: false, laundry: true, image: 'private' },
] as const;

export function brochurePackages(categoryId: string): PackageInsert[] {
  return tiers.map((tier, index) => ({
    category_id: categoryId,
    slug: tier.slug,
    name: tier.name,
    description: `14 days in Makkah & Madinah with flights, stays, Bangalore-style meals and ziyarat.${tier.shuttle ? ' Shuttle bus service included.' : ''}`,
    image_url: `/travel/${tier.image}.webp`,
    image_alt: tier.image === 'madinah' ? 'Masjid an-Nabawi and its courtyard in Madinah' : tier.image === 'private' ? 'The Kaaba and its golden detailing in Makkah' : 'The Kaaba at Masjid al-Haram in Makkah',
    destinations: 'Makkah & Madinah',
    departure_city: 'Bangalore',
    duration_days: 14,
    sharing: '4/5 Sharing',
    hotel_details: `Makkah hotel: approximately ${tier.makkah.toLocaleString('en-IN')} metres from Haram. Madinah hotel: approximately ${tier.madinah.toLocaleString('en-IN')} metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.${tier.shuttle ? ' Shuttle bus service included.' : ''}`,
    inclusions: [
      'Round-trip air ticket', 'Umrah visa with insurance', '14-day package with Makkah & Madinah accommodation',
      'Internal transfers by AC buses', 'Wheelchair for travellers who need one',
      ...(tier.shuttle ? ['Shuttle bus service'] : []), ...(tier.laundry ? ['Laundry service'] : []),
      'Bangalore-style food', 'Makkah, Madinah & Badr ziyarat', 'Complimentary travel bag',
      'Emergency medical assistance', '5 litres of Zamzam water', tier.baggage,
    ],
    exclusions: [],
    itinerary: [],
    terms: 'Infant fare up to 18 months: ₹35,313, subject to confirmation. Adult price is per person on 4/5 sharing. Departure dates, flight routing, airline, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child fares and any additional charges are quoted separately.',
    options: [{ id: `${tier.slug}-flight`, airline: tier.flight, rate: tier.rate, dates: [] }],
    featured: false,
    published: true,
    sort_order: 10 + index,
  }));
}
