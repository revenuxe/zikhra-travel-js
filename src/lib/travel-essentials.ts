export const essentialsBase = "/travel-essentials";

export const travelEssentials = [
  {
    slug: "visa-assistance", name: "Visa assistance", label: "Visa assistance", eyebrow: "YOUR NEXT STAMP STARTS HERE",
    title: "A new country.", accent: "A clearer next step.",
    description: "Tell us where you're going. Get help understanding your visa application, organising your documents and planning the next step.",
    short: "Your destination, your documents, a little expert direction.",
    image: "/travel/essentials-visa-1600.webp",
    imageAlt: "Passport and boarding pass ready for an international journey", position: "center 48%",
    cta: "Get visa assistance", formTitle: "Where would you like to go?", formIntro: "Start with your destination and travel plans. Our team will follow up with the next steps.",
    features: ["Destination-specific enquiry", "Document checklist support", "Application planning"],
    details: [
      { title: "Start with your destination", text: "Share the country, purpose of travel and passport nationality so we can understand your enquiry." },
      { title: "Get your documents in order", text: "Discuss the application checklist and the documents you may need to prepare." },
      { title: "Plan with a person", text: "Talk through your dates and questions with our Bengaluru team before you proceed." },
    ],
    faqs: [
      { question: "Can I enquire before booking my flights?", answer: "Yes. Share your intended travel dates and destination, even if your itinerary is still taking shape." },
      { question: "Does assistance guarantee a visa?", answer: "Visa decisions are made by the relevant authority. We provide planning and application assistance; approval and processing times cannot be guaranteed." },
      { question: "Do I need to upload my passport now?", answer: "No. This form only collects your travel plans and contact details. Our team will explain any documents needed when following up." },
    ],
  },
  {
    slug: "flight-tickets", name: "Flight tickets", label: "Flights", eyebrow: "GOOD JOURNEYS START WITH THE RIGHT FLIGHT",
    title: "From here.", accent: "To your next chapter.",
    description: "A quick escape, a long-awaited reunion or a trip for work. Share your route and dates, and let us help you find a flight that fits.",
    short: "Domestic or international. Find a route around your plans.",
    image: "/travel/essentials-flights-1600.webp",
    imageAlt: "Airplane wing above the clouds in warm evening light", position: "center 55%",
    cta: "Request flight options", formTitle: "Let's find your way there.", formIntro: "Share your route, dates and who's travelling. We'll help you compare suitable options.",
    features: ["Domestic & international", "One-way & return journeys", "Cabin & baggage preferences"],
    details: [
      { title: "A route that makes sense", text: "Tell us your departure city, destination and preference for direct flights or connections." },
      { title: "The details that matter", text: "Share cabin, baggage and traveller requirements so we can look at suitable options." },
      { title: "Review before you book", text: "Discuss the available fare, inclusions and booking conditions before confirming your ticket." },
    ],
    faqs: [
      { question: "Can you help with domestic and international flights?", answer: "Yes. Share the cities or airports you want to travel between, your dates and number of passengers." },
      { question: "Can I request a one-way or return ticket?", answer: "Both are available in the enquiry form. For a multi-city itinerary, add each leg in the additional requirements field." },
      { question: "Does submitting the form reserve a ticket?", answer: "No. This is a request for flight options. Fares and availability are confirmed by the team before you decide to book." },
    ],
  },
  {
    slug: "hotel-booking", name: "Hotel stays", label: "Hotels", eyebrow: "SOMEWHERE YOU'LL LOVE COMING BACK TO",
    title: "Check in.", accent: "Feel at ease.",
    description: "A city break, a family holiday or a business stay. Tell us what a comfortable stay looks like to you, and we'll help with the search.",
    short: "The right location, the right room, your kind of stay.",
    image: "/travel/essentials-hotels-1600.webp",
    imageAlt: "Resort swimming pool surrounded by palms and comfortable guest rooms", position: "center",
    cta: "Find my stay", formTitle: "Make yourself at home.", formIntro: "Tell us where you're staying, your dates and the little things that make a difference.",
    features: ["City stays & holiday hotels", "Family & business rooms", "Location & budget preferences"],
    details: [
      { title: "Location comes first", text: "Share the city, neighbourhood or landmark you'd like to stay near." },
      { title: "Room for everyone", text: "Let us know your room count, adults, children and any accessibility or bedding requests." },
      { title: "A stay within your plans", text: "Discuss your preferred category and nightly budget, then review the inclusions before booking." },
    ],
    faqs: [
      { question: "Can I request a hotel near a specific landmark?", answer: "Yes. Include the landmark, neighbourhood or hotel name in your destination or additional requirements." },
      { question: "Can I request family rooms or breakfast?", answer: "Yes. Add the ages of children, bedding preferences and meal requirements so we can consider them when finding options." },
      { question: "Are rates and rooms confirmed immediately?", answer: "No. Our team will check availability and share the price, room type and applicable terms before you confirm." },
    ],
  },
  {
    slug: "airport-transfers", name: "Airport transfers", label: "Transfers", eyebrow: "LAND. BREATHE. YOU'RE ON YOUR WAY.",
    title: "A smoother arrival.", accent: "A simpler goodbye.",
    description: "From the terminal to your hotel, or back in time for take-off. Plan your pickup, your passengers and your luggage in one conversation.",
    short: "Airport to hotel, or back again. Plan your pickup ahead.",
    image: "/travel/essentials-transfers-1600.webp",
    imageAlt: "View from inside a car travelling along a sunlit road", position: "center",
    cta: "Plan my transfer", formTitle: "Your ride starts here.", formIntro: "Add your pickup, drop-off and timing. We'll help plan a vehicle around your group.",
    features: ["Airport pickups & drop-offs", "Private vehicle enquiries", "Passenger & luggage planning"],
    details: [
      { title: "A pickup with a plan", text: "Share your airport or address, pickup date and local time, plus a flight number if you have one." },
      { title: "Space for your journey", text: "Tell us how many people and bags are coming so we can discuss an appropriate vehicle." },
      { title: "Details before departure", text: "Confirm the pickup arrangements, price and available service with our team ahead of your trip." },
    ],
    faqs: [
      { question: "Can I book a transfer for a group?", answer: "Yes. Share your passenger count, luggage and preferred vehicle. The team will discuss available options." },
      { question: "Which time should I enter?", answer: "Use the local date and time at your pickup location. Include your flight number and any timing notes when available." },
      { question: "Can I request a return transfer?", answer: "Yes. Add the return date, pickup point and time in additional requirements so the team can include it in your quote." },
    ],
  },
] as const;

export type EssentialService = typeof travelEssentials[number];
export type EssentialSlug = EssentialService["slug"];
export const getEssentialService = (slug: string) => travelEssentials.find(service => service.slug === slug);
