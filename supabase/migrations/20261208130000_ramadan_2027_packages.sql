-- Ramadan 2027 brochure names and prices. Preserve existing listings and admin edits.
begin;
do $migration$
declare target_category uuid;
begin
 select id into strict target_category from public.travel_categories where slug = 'ramadan' and published;
 insert into public.travel_packages (category_id, slug, name, description, image_url, image_alt, destinations, departure_city, duration_days, sharing, hotel_details, inclusions, exclusions, itinerary, terms, options, featured, published, sort_order)
 select target_category, incoming.slug, incoming.name, incoming.description, incoming.image_url, incoming.image_alt, incoming.destinations, incoming.departure_city, incoming.duration_days, incoming.sharing, incoming.hotel_details, incoming.inclusions, incoming.exclusions, incoming.itinerary, incoming.terms, incoming.options, incoming.featured, incoming.published, incoming.sort_order
 from jsonb_populate_recordset(null::public.travel_packages, $packages$[
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "ramadan-2027-first-15-days",
    "name": "First 15 Days",
    "description": "Ramadan 2027 • 15 days • Makkah & Madinah with return flights, stays, Bangalore-style food and ziyarat.",
    "image_url": "/travel/ramadan.webp",
    "image_alt": "The Kaaba surrounded by worshippers at night in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": 15,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 350 metres from Haram. Madinah hotel: approximately 150 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket (via / direct flights)",
      "Umrah visa with insurance",
      "Makkah & Madinah hotel accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "Ground staff available 24/7",
      "Departure baggage: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.",
      "Complimentary Zamzam water"
    ],
    "exclusions": [],
    "itinerary": [
      "First stay: 10 days in Makkah",
      "Second stay: 5 days in Madinah"
    ],
    "terms": "Ramadan 2027 package. Duration as advertised: 15 days. Stay plan is as printed in the brochure; final number of nights, total duration and travel days will be confirmed with the flight schedule. Price is per adult on 4/5 sharing. Departure dates, airline, flight routing, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child and infant fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "ramadan-2027-first-15-days-flight",
        "airline": "Via / direct flights",
        "rate": 130313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 20
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "ramadan-2027-last-20-days",
    "name": "Last 20 Days",
    "description": "Ramadan 2027 • 18/20 days • Makkah & Madinah with return flights, stays, Bangalore-style food and ziyarat. Eid in Makkah.",
    "image_url": "/travel/ramadan.webp",
    "image_alt": "The Kaaba surrounded by worshippers at night in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": null,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 350 metres from Haram. Madinah hotel: approximately 150 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket (via / direct flights)",
      "Umrah visa with insurance",
      "Makkah & Madinah hotel accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "Ground staff available 24/7",
      "Departure baggage: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.",
      "Complimentary Zamzam water",
      "Eid in Makkah"
    ],
    "exclusions": [],
    "itinerary": [
      "First stay: 5 days in Madinah",
      "Second stay: 12 days in Makkah"
    ],
    "terms": "Ramadan 2027 package. Duration as advertised: 18/20 days. Stay plan is as printed in the brochure; final number of nights, total duration and travel days will be confirmed with the flight schedule. Price is per adult on 4/5 sharing. Departure dates, airline, flight routing, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child and infant fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "ramadan-2027-last-20-days-flight",
        "airline": "Via / direct flights",
        "rate": 175313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 21
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "ramadan-2027-full-month",
    "name": "Full Month",
    "description": "Ramadan 2027 • 32/34 days • Makkah & Madinah with return flights, stays, Bangalore-style food and ziyarat. Eid in Makkah.",
    "image_url": "/travel/ramadan.webp",
    "image_alt": "The Kaaba surrounded by worshippers at night in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": null,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 350 metres from Haram. Madinah hotel: approximately 150 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket (via / direct flights)",
      "Umrah visa with insurance",
      "Makkah & Madinah hotel accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "Ground staff available 24/7",
      "Departure baggage: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.",
      "Complimentary Zamzam water",
      "Eid in Makkah"
    ],
    "exclusions": [],
    "itinerary": [
      "First stay: 11 days in Makkah",
      "Second stay: 10 days in Madinah",
      "Third stay: 11 days in Makkah"
    ],
    "terms": "Ramadan 2027 package. Duration as advertised: 32/34 days. Stay plan is as printed in the brochure; final number of nights, total duration and travel days will be confirmed with the flight schedule. Price is per adult on 4/5 sharing. Departure dates, airline, flight routing, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child and infant fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "ramadan-2027-full-month-flight",
        "airline": "Via / direct flights",
        "rate": 230313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 22
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "ramadan-2027-shuttle-package",
    "name": "Shuttle Package",
    "description": "Ramadan 2027 • 32/34 days • Makkah & Madinah with return flights, stays, Bangalore-style food and ziyarat. Eid in Makkah.",
    "image_url": "/travel/ramadan.webp",
    "image_alt": "The Kaaba surrounded by worshippers at night in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": null,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 1,850 metres from Haram. Madinah hotel: approximately 1,950 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket (via / direct flights)",
      "Umrah visa with insurance",
      "Makkah & Madinah hotel accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "Ground staff available 24/7",
      "Departure baggage: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin.",
      "Complimentary Zamzam water",
      "Eid in Makkah"
    ],
    "exclusions": [],
    "itinerary": [
      "First stay: 11 days in Makkah",
      "Second stay: 10 days in Madinah",
      "Third stay: 11 days in Makkah"
    ],
    "terms": "Ramadan 2027 package. Duration as advertised: 32/34 days. Stay plan is as printed in the brochure; final number of nights, total duration and travel days will be confirmed with the flight schedule. Price is per adult on 4/5 sharing. Departure dates, airline, flight routing, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child and infant fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "ramadan-2027-shuttle-package-flight",
        "airline": "Via / direct flights",
        "rate": 185313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 23
  }
]$packages$::jsonb) as incoming
 on conflict (slug) do nothing;
 if (select count(*) from public.travel_packages where slug in ('ramadan-2027-first-15-days','ramadan-2027-last-20-days','ramadan-2027-full-month','ramadan-2027-shuttle-package')) <> 4 then
  raise exception 'Expected all four Ramadan 2027 packages';
 end if;
end $migration$;
commit;
