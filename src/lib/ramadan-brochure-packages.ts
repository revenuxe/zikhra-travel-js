import type { Database } from '@/integrations/supabase/types';

type PackageInsert = Database['public']['Tables']['travel_packages']['Insert'];

// Ramadan 2027 brochure names and stay plans; exact departures remain editable.
const tiers = [
  { slug: 'ramadan-2027-first-15-days', name: 'First 15 Days', rate: 130313, duration: 15, durationLabel: '15 days', makkah: 350, madinah: 150, eid: false, itinerary: ['First stay: 10 days in Makkah', 'Second stay: 5 days in Madinah'] },
  { slug: 'ramadan-2027-last-20-days', name: 'Last 20 Days', rate: 175313, duration: null, durationLabel: '18/20 days', makkah: 350, madinah: 150, eid: true, itinerary: ['First stay: 5 days in Madinah', 'Second stay: 12 days in Makkah'] },
  { slug: 'ramadan-2027-full-month', name: 'Full Month', rate: 230313, duration: null, durationLabel: '32/34 days', makkah: 350, madinah: 150, eid: true, itinerary: ['First stay: 11 days in Makkah', 'Second stay: 10 days in Madinah', 'Third stay: 11 days in Makkah'] },
  { slug: 'ramadan-2027-shuttle-package', name: 'Shuttle Package', rate: 185313, duration: null, durationLabel: '32/34 days', makkah: 1850, madinah: 1950, eid: true, itinerary: ['First stay: 11 days in Makkah', 'Second stay: 10 days in Madinah', 'Third stay: 11 days in Makkah'] },
] as const;

export function ramadanBrochurePackages(categoryId: string): PackageInsert[] {
  return tiers.map((tier, index) => ({
    category_id: categoryId,
    slug: tier.slug,
    name: tier.name,
    description: `Ramadan 2027 • ${tier.durationLabel} • Makkah & Madinah with return flights, stays, Bangalore-style food and ziyarat.${tier.eid ? ' Eid in Makkah.' : ''}`,
    image_url: '/travel/ramadan.webp',
    image_alt: 'The Kaaba surrounded by worshippers at night in Makkah',
    destinations: 'Makkah & Madinah',
    departure_city: 'Bangalore',
    duration_days: tier.duration,
    sharing: '4/5 Sharing',
    hotel_details: `Makkah hotel: approximately ${tier.makkah.toLocaleString('en-IN')} metres from Haram. Madinah hotel: approximately ${tier.madinah.toLocaleString('en-IN')} metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.`,
    inclusions: [
      'Round-trip air ticket (via / direct flights)', 'Umrah visa with insurance',
      'Makkah & Madinah hotel accommodation', 'Internal transfers by AC buses',
      'Wheelchair for travellers who need one', 'Laundry service', 'Bangalore-style food',
      'Makkah, Madinah & Badr ziyarat', 'Complimentary travel bag',
      'Emergency medical assistance', 'Ground staff available 24/7',
      'Departure baggage: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.',
      'Complimentary Zamzam water', ...(tier.eid ? ['Eid in Makkah'] : []),
    ],
    exclusions: [],
    itinerary: [...tier.itinerary],
    terms: `Ramadan 2027 package. Duration as advertised: ${tier.durationLabel}. Stay plan is as printed in the brochure; final number of nights, total duration and travel days will be confirmed with the flight schedule. Price is per adult on 4/5 sharing. Departure dates, airline, flight routing, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child and infant fares and any additional charges are quoted separately.`,
    options: [{ id: `${tier.slug}-flight`, airline: 'Via / direct flights', rate: tier.rate, dates: [] }],
    featured: false,
    published: true,
    sort_order: 20 + index,
  }));
}
