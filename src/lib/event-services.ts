const eventImage = (name: string) => `/events/${name}.webp`;
export const eventServices = [
  { slug: "birthdays", name: "Birthdays", category: "Birthdays", tag: "Another year, more joy", description: "First birthdays, kids' parties and milestone celebrations, with a theme that feels like you.", image: eventImage("birthdays") },
  { slug: "corporate-events", name: "Corporate events", category: "Corporate", tag: "Bring your people together", description: "Conferences, annual days, team gatherings and award nights shaped around your business.", image: eventImage("corporate") },
  { slug: "haldi", name: "Haldi", category: "Wedding festivities", tag: "A little sunshine, a lot of love", description: "Marigold moments, joyful details and a vibrant setting for your Haldi celebration.", image: eventImage("haldi") },
  { slug: "anniversaries", name: "Anniversaries", category: "Anniversaries", tag: "Your story, celebrated", description: "Intimate dinners and milestone parties to honour the years you have shared.", image: eventImage("anniversaries") },
  { slug: "weddings", name: "Weddings", category: "Wedding festivities", tag: "A beautiful beginning", description: "Thoughtful wedding and reception planning, from the setting to the flow of your day.", image: eventImage("weddings") },
  { slug: "mehendi-sangeet", name: "Mehendi & Sangeet", category: "Wedding festivities", tag: "Colour, music & togetherness", description: "Welcoming spaces, lively evenings and personal touches for your pre-wedding festivities.", image: eventImage("mehendi-sangeet") },
  { slug: "engagements", name: "Engagements", category: "Wedding festivities", tag: "The start of something special", description: "Ring ceremonies and engagement parties for your next chapter together.", image: eventImage("engagements") },
  { slug: "baby-showers", name: "Baby showers", category: "More celebrations", tag: "Little moments, big love", description: "Soft palettes, playful themes and warm gatherings to welcome a new beginning.", image: eventImage("baby-showers") },
  { slug: "housewarmings", name: "Housewarmings", category: "More celebrations", tag: "New home, happy memories", description: "Bring family and friends together with a welcoming celebration in your new space.", image: eventImage("housewarmings") },
  { slug: "product-launches", name: "Product launches", category: "Corporate", tag: "Make an impression", description: "Launches, store openings and brand gatherings with a clear purpose and a memorable setting.", image: eventImage("product-launches") },
  { slug: "family-gatherings", name: "Family gatherings", category: "More celebrations", tag: "Together is a lovely place", description: "Reunions, festive get-togethers and retirement celebrations for your favourite people.", image: eventImage("family-gatherings") },
  { slug: "private-parties", name: "Private parties", category: "More celebrations", tag: "Just because, beautifully done", description: "Dinner parties, graduation celebrations and personal occasions worth making time for.", image: eventImage("private-parties") },
];

export type EventOption = { name: string; description: string; image: string; imageAlt: string };

const options: Record<string, EventOption[]> = {
  "birthdays": [
    {
      "name": "First birthday",
      "description": "Gentle colours, a cake-table backdrop and a welcoming space for family.",
      "image": "/events/options/birthdays-1.webp",
      "imageAlt": "First birthday event styling inspiration"
    },
    {
      "name": "Kids' theme party",
      "description": "A favourite theme, playful decor and activities suited to the age group.",
      "image": "/events/options/birthdays-2.webp",
      "imageAlt": "Kids' theme party event styling inspiration"
    },
    {
      "name": "Milestone birthday",
      "description": "Personal styling, a photo corner and an evening built around the guest of honour.",
      "image": "/events/options/birthdays-3.webp",
      "imageAlt": "Milestone birthday event styling inspiration"
    },
    {
      "name": "Birthday lunch party",
      "description": "Bring family and friends together with a birthday meal, a cake table and relaxed guest arrangements.",
      "image": "/events/options/birthdays-4.webp",
      "imageAlt": "Birthday lunch party event styling inspiration"
    }
  ],
  "corporate-events": [
    {
      "name": "Conferences & meetings",
      "description": "Discuss seating, stage, sound and a practical programme for your delegates.",
      "image": "/events/options/corporate-events-1.webp",
      "imageAlt": "Conferences & meetings event styling inspiration"
    },
    {
      "name": "Annual days & awards",
      "description": "A stage, recognition moments and a celebration for your whole team.",
      "image": "/events/options/corporate-events-2.webp",
      "imageAlt": "Annual days & awards event styling inspiration"
    },
    {
      "name": "Team gatherings",
      "description": "Informal settings, shared activities and time to connect beyond work.",
      "image": "/events/options/corporate-events-3.webp",
      "imageAlt": "Team gatherings event styling inspiration"
    },
    {
      "name": "Corporate dinner",
      "description": "A hosted dinner with thoughtful seating, a suitable menu and time for your team to connect.",
      "image": "/events/options/corporate-events-4.webp",
      "imageAlt": "Corporate dinner event styling inspiration"
    }
  ],
  "haldi": [
    {
      "name": "Garden Haldi",
      "description": "Marigold-inspired styling and a relaxed outdoor setting.",
      "image": "/events/options/haldi-1.webp",
      "imageAlt": "Garden Haldi event styling inspiration"
    },
    {
      "name": "Intimate Haldi",
      "description": "A colourful home or small-venue celebration with your closest people.",
      "image": "/events/options/haldi-2.webp",
      "imageAlt": "Intimate Haldi event styling inspiration"
    },
    {
      "name": "Haldi & welcome lunch",
      "description": "Bring the ceremony and a welcoming meal into one considered schedule.",
      "image": "/events/options/haldi-3.webp",
      "imageAlt": "Haldi & welcome lunch event styling inspiration"
    },
    {
      "name": "Haldi celebration bites",
      "description": "Welcome your guests with a styled refreshment table, light bites and colourful touches for your Haldi.",
      "image": "/events/options/haldi-4.webp",
      "imageAlt": "Haldi celebration bites event styling inspiration"
    }
  ],
  "anniversaries": [
    {
      "name": "Intimate anniversary",
      "description": "A styled dinner and personal touches for a small gathering.",
      "image": "/events/options/anniversaries-1.webp",
      "imageAlt": "Intimate anniversary event styling inspiration"
    },
    {
      "name": "Milestone celebration",
      "description": "Bring family and friends together to celebrate a special year.",
      "image": "/events/options/anniversaries-2.webp",
      "imageAlt": "Milestone celebration event styling inspiration"
    },
    {
      "name": "Surprise celebration",
      "description": "Discuss the reveal, decor and coordination around your surprise.",
      "image": "/events/options/anniversaries-3.webp",
      "imageAlt": "Surprise celebration event styling inspiration"
    },
    {
      "name": "Anniversary banquet",
      "description": "Celebrate another chapter with a shared meal, welcoming tables and a personalised setting.",
      "image": "/events/options/anniversaries-4.webp",
      "imageAlt": "Anniversary banquet event styling inspiration"
    }
  ],
  "weddings": [
    {
      "name": "Wedding ceremony",
      "description": "Discuss venue styling, guest flow and coordination for your ceremony.",
      "image": "/events/options/weddings-1.webp",
      "imageAlt": "Wedding ceremony event styling inspiration"
    },
    {
      "name": "Wedding reception",
      "description": "A welcoming entrance, stage styling and an evening programme.",
      "image": "/events/options/weddings-2.webp",
      "imageAlt": "Wedding reception event styling inspiration"
    },
    {
      "name": "Multi-day celebrations",
      "description": "Bring pre-wedding occasions, the wedding and reception into one plan.",
      "image": "/events/options/weddings-3.webp",
      "imageAlt": "Multi-day celebrations event styling inspiration"
    },
    {
      "name": "Wedding banquet",
      "description": "Bring your wedding meal, guest seating and service arrangements together around your celebrations.",
      "image": "/events/options/weddings-4.webp",
      "imageAlt": "Wedding banquet event styling inspiration"
    }
  ],
  "mehendi-sangeet": [
    {
      "name": "Mehendi afternoon",
      "description": "Comfortable seating, colourful details and time with your favourite people.",
      "image": "/events/options/mehendi-sangeet-1.webp",
      "imageAlt": "Mehendi afternoon event styling inspiration"
    },
    {
      "name": "Sangeet evening",
      "description": "A lively programme with stage, sound and performance coordination.",
      "image": "/events/options/mehendi-sangeet-2.webp",
      "imageAlt": "Sangeet evening event styling inspiration"
    },
    {
      "name": "Mehendi & Sangeet",
      "description": "Plan both celebrations with a connected theme and a thoughtful schedule.",
      "image": "/events/options/mehendi-sangeet-3.webp",
      "imageAlt": "Mehendi & Sangeet event styling inspiration"
    },
    {
      "name": "Mehendi treats & refreshments",
      "description": "Keep your afternoon gathering relaxed with a colourful dessert table and refreshments for your guests.",
      "image": "/events/options/mehendi-sangeet-4.webp",
      "imageAlt": "Mehendi treats & refreshments event styling inspiration"
    }
  ],
  "engagements": [
    {
      "name": "Intimate ring ceremony",
      "description": "A personal setting for the ceremony and your closest family.",
      "image": "/events/options/engagements-1.webp",
      "imageAlt": "Intimate ring ceremony event styling inspiration"
    },
    {
      "name": "Engagement party",
      "description": "Decor, a photo setting and a celebration to mark your next chapter.",
      "image": "/events/options/engagements-2.webp",
      "imageAlt": "Engagement party event styling inspiration"
    },
    {
      "name": "Engagement & dinner",
      "description": "Connect the ring ceremony with a welcoming meal and guest arrangements.",
      "image": "/events/options/engagements-3.webp",
      "imageAlt": "Engagement & dinner event styling inspiration"
    },
    {
      "name": "Engagement lunch",
      "description": "Mark your ring ceremony with a relaxed family lunch and thoughtful table styling.",
      "image": "/events/options/engagements-4.webp",
      "imageAlt": "Engagement lunch event styling inspiration"
    }
  ],
  "baby-showers": [
    {
      "name": "At-home baby shower",
      "description": "Soft styling and a comfortable gathering in a familiar space.",
      "image": "/events/options/baby-showers-1.webp",
      "imageAlt": "At-home baby shower event styling inspiration"
    },
    {
      "name": "Themed baby shower",
      "description": "A colour palette, cake table and photo corner around your chosen theme.",
      "image": "/events/options/baby-showers-2.webp",
      "imageAlt": "Themed baby shower event styling inspiration"
    },
    {
      "name": "Garden celebration",
      "description": "A relaxed outdoor gathering with seating and weather plans to discuss.",
      "image": "/events/options/baby-showers-3.webp",
      "imageAlt": "Garden celebration event styling inspiration"
    },
    {
      "name": "Baby shower brunch",
      "description": "A welcoming daytime gathering with a shared meal, soft styling and space for your closest people.",
      "image": "/events/options/baby-showers-4.webp",
      "imageAlt": "Baby shower brunch event styling inspiration"
    }
  ],
  "housewarmings": [
    {
      "name": "At-home welcome",
      "description": "Welcoming decor, guest flow and practical arrangements for your new home.",
      "image": "/events/options/housewarmings-1.webp",
      "imageAlt": "At-home welcome event styling inspiration"
    },
    {
      "name": "Housewarming lunch",
      "description": "Bring a shared meal and a relaxed gathering into one plan.",
      "image": "/events/options/housewarmings-2.webp",
      "imageAlt": "Housewarming lunch event styling inspiration"
    },
    {
      "name": "Evening gathering",
      "description": "Warm lighting, a welcoming entrance and time to enjoy your new space.",
      "image": "/events/options/housewarmings-3.webp",
      "imageAlt": "Evening gathering event styling inspiration"
    },
    {
      "name": "Housewarming buffet",
      "description": "Welcome everyone to your new home with a buffet, practical guest flow and warm personal touches.",
      "image": "/events/options/housewarmings-4.webp",
      "imageAlt": "Housewarming buffet event styling inspiration"
    }
  ],
  "product-launches": [
    {
      "name": "Product reveal",
      "description": "A reveal moment, display styling and a programme around your product.",
      "image": "/events/options/product-launches-1.webp",
      "imageAlt": "Product reveal event styling inspiration"
    },
    {
      "name": "Store opening",
      "description": "Discuss entrance decor, visitor flow and opening-day coordination.",
      "image": "/events/options/product-launches-2.webp",
      "imageAlt": "Store opening event styling inspiration"
    },
    {
      "name": "Brand gathering",
      "description": "A setting and event schedule shaped around your audience and goals.",
      "image": "/events/options/product-launches-3.webp",
      "imageAlt": "Brand gathering event styling inspiration"
    },
    {
      "name": "Launch networking reception",
      "description": "Bring guests, partners and your team together over refreshments after your brand or product reveal.",
      "image": "/events/options/product-launches-4.webp",
      "imageAlt": "Launch networking reception event styling inspiration"
    }
  ],
  "family-gatherings": [
    {
      "name": "Family reunion",
      "description": "A welcoming space and a flexible plan for different generations.",
      "image": "/events/options/family-gatherings-1.webp",
      "imageAlt": "Family reunion event styling inspiration"
    },
    {
      "name": "Festive gathering",
      "description": "Seasonal styling, shared meals and activities to discuss together.",
      "image": "/events/options/family-gatherings-2.webp",
      "imageAlt": "Festive gathering event styling inspiration"
    },
    {
      "name": "Retirement celebration",
      "description": "Personal touches and a programme to celebrate a meaningful milestone.",
      "image": "/events/options/family-gatherings-3.webp",
      "imageAlt": "Retirement celebration event styling inspiration"
    },
    {
      "name": "Family celebration lunch",
      "description": "Bring generations together over a shared meal with seating and service planned around your family.",
      "image": "/events/options/family-gatherings-4.webp",
      "imageAlt": "Family celebration lunch event styling inspiration"
    }
  ],
  "private-parties": [
    {
      "name": "Private dinner",
      "description": "Table styling, seating and a relaxed evening with your chosen guests.",
      "image": "/events/options/private-parties-1.webp",
      "imageAlt": "Private dinner event styling inspiration"
    },
    {
      "name": "Graduation party",
      "description": "A personal theme and a celebration to mark the next chapter.",
      "image": "/events/options/private-parties-2.webp",
      "imageAlt": "Graduation party event styling inspiration"
    },
    {
      "name": "Theme party",
      "description": "Bring your idea, preferred music and atmosphere into a tailored plan.",
      "image": "/events/options/private-parties-3.webp",
      "imageAlt": "Theme party event styling inspiration"
    },
    {
      "name": "Private dining celebration",
      "description": "Plan a personal gathering around your favourite food, a styled table and a relaxed pace.",
      "image": "/events/options/private-parties-4.webp",
      "imageAlt": "Private dining celebration event styling inspiration"
    }
  ]
};

export type EventService = typeof eventServices[number];
export const eventOptions = (slug: string) => options[slug] || [];
export const getEventService = (slug: string) => eventServices.find(service => service.slug === slug);
