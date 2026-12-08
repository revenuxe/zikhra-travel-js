-- Zikhra brochure collection: insert missing packages without overwriting admin edits.
begin;
do $migration$
declare target_category uuid;
begin
 select id into strict target_category from public.travel_categories where slug = 'classic' and published;
 insert into public.travel_packages (category_id, slug, name, description, image_url, image_alt, destinations, departure_city, duration_days, sharing, hotel_details, inclusions, exclusions, itinerary, terms, options, featured, published, sort_order)
 select target_category, incoming.slug, incoming.name, incoming.description, incoming.image_url, incoming.image_alt, incoming.destinations, incoming.departure_city, incoming.duration_days, incoming.sharing, incoming.hotel_details, incoming.inclusions, incoming.exclusions, incoming.itinerary, incoming.terms, incoming.options, incoming.featured, incoming.published, incoming.sort_order
 from jsonb_populate_recordset(null::public.travel_packages, $packages$[
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "zikhra-serenity-umrah-14-days",
    "name": "Zikhra Serenity Umrah",
    "description": "14 days in Makkah & Madinah with flights, stays, Bangalore-style meals and ziyarat. Shuttle bus service included.",
    "image_url": "/travel/makkah.webp",
    "image_alt": "The Kaaba at Masjid al-Haram in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": 14,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 1,800 metres from Haram. Madinah hotel: approximately 1,950 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed. Shuttle bus service included.",
    "inclusions": [
      "Round-trip air ticket",
      "Umrah visa with insurance",
      "14-day package with Makkah & Madinah accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Shuttle bus service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "5 litres of Zamzam water",
      "Departure: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin."
    ],
    "exclusions": [],
    "itinerary": [],
    "terms": "Infant fare up to 18 months: ₹35,313, subject to confirmation. Adult price is per person on 4/5 sharing. Departure dates, flight routing, airline, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "zikhra-serenity-umrah-14-days-flight",
        "airline": "Connecting / direct flight",
        "rate": 85313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 10
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "zikhra-harmony-umrah-14-days",
    "name": "Zikhra Harmony Umrah",
    "description": "14 days in Makkah & Madinah with flights, stays, Bangalore-style meals and ziyarat.",
    "image_url": "/travel/madinah.webp",
    "image_alt": "Masjid an-Nabawi and its courtyard in Madinah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": 14,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 900 metres from Haram. Madinah hotel: approximately 500 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket",
      "Umrah visa with insurance",
      "14-day package with Makkah & Madinah accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "5 litres of Zamzam water",
      "Departure: 20 kg checked + 5 kg cabin. Arrival: 20 kg + 20 kg checked + 5 kg cabin."
    ],
    "exclusions": [],
    "itinerary": [],
    "terms": "Infant fare up to 18 months: ₹35,313, subject to confirmation. Adult price is per person on 4/5 sharing. Departure dates, flight routing, airline, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "zikhra-harmony-umrah-14-days-flight",
        "airline": "Connecting / direct flight",
        "rate": 95313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 11
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "zikhra-radiance-umrah-14-days",
    "name": "Zikhra Radiance Umrah",
    "description": "14 days in Makkah & Madinah with flights, stays, Bangalore-style meals and ziyarat.",
    "image_url": "/travel/makkah.webp",
    "image_alt": "The Kaaba at Masjid al-Haram in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": 14,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 550 metres from Haram. Madinah hotel: approximately 300 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket",
      "Umrah visa with insurance",
      "14-day package with Makkah & Madinah accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "5 litres of Zamzam water",
      "Departure and arrival: 30 kg checked + 7 kg cabin."
    ],
    "exclusions": [],
    "itinerary": [],
    "terms": "Infant fare up to 18 months: ₹35,313, subject to confirmation. Adult price is per person on 4/5 sharing. Departure dates, flight routing, airline, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "zikhra-radiance-umrah-14-days-flight",
        "airline": "Direct flight",
        "rate": 105313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 12
  },
  {
    "category_id": "00000000-0000-0000-0000-000000000000",
    "slug": "zikhra-signature-umrah-14-days",
    "name": "Zikhra Signature Umrah",
    "description": "14 days in Makkah & Madinah with flights, stays, Bangalore-style meals and ziyarat.",
    "image_url": "/travel/private.webp",
    "image_alt": "The Kaaba and its golden detailing in Makkah",
    "destinations": "Makkah & Madinah",
    "departure_city": "Bangalore",
    "duration_days": 14,
    "sharing": "4/5 Sharing",
    "hotel_details": "Makkah hotel: approximately 350 metres from Haram. Madinah hotel: approximately 150 metres from Masjid an-Nabawi. Hotel names and routes to be confirmed.",
    "inclusions": [
      "Round-trip air ticket",
      "Umrah visa with insurance",
      "14-day package with Makkah & Madinah accommodation",
      "Internal transfers by AC buses",
      "Wheelchair for travellers who need one",
      "Laundry service",
      "Bangalore-style food",
      "Makkah, Madinah & Badr ziyarat",
      "Complimentary travel bag",
      "Emergency medical assistance",
      "5 litres of Zamzam water",
      "Departure: 20 kg checked + 7 kg cabin. Arrival: 20 kg + 20 kg checked + 7 kg cabin."
    ],
    "exclusions": [],
    "itinerary": [],
    "terms": "Infant fare up to 18 months: ₹35,313, subject to confirmation. Adult price is per person on 4/5 sharing. Departure dates, flight routing, airline, hotel allocation, baggage allowances, visa eligibility and final availability must be confirmed before booking. Child fares and any additional charges are quoted separately.",
    "options": [
      {
        "id": "zikhra-signature-umrah-14-days-flight",
        "airline": "Saudia",
        "rate": 125313,
        "dates": []
      }
    ],
    "featured": false,
    "published": true,
    "sort_order": 13
  }
]$packages$::jsonb) as incoming
 on conflict (slug) do nothing;
 if (select count(*) from public.travel_packages where slug in ('zikhra-serenity-umrah-14-days','zikhra-harmony-umrah-14-days','zikhra-radiance-umrah-14-days','zikhra-signature-umrah-14-days')) <> 4 then
  raise exception 'Expected all four Zikhra brochure packages';
 end if;
end $migration$;
commit;
