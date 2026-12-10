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

const options: Record<string, {name: string; description: string}[]> = {
  "birthdays": [
    {
      "name": "First birthday",
      "description": "Gentle colours, a cake-table backdrop and a welcoming space for family."
    },
    {
      "name": "Kids? theme party",
      "description": "A favourite theme, playful decor and activities suited to the age group."
    },
    {
      "name": "Milestone birthday",
      "description": "Personal styling, a photo corner and an evening built around the guest of honour."
    }
  ],
  "corporate-events": [
    {
      "name": "Conferences & meetings",
      "description": "Discuss seating, stage, sound and a practical programme for your delegates."
    },
    {
      "name": "Annual days & awards",
      "description": "A stage, recognition moments and a celebration for your whole team."
    },
    {
      "name": "Team gatherings",
      "description": "Informal settings, shared activities and time to connect beyond work."
    }
  ],
  "haldi": [
    {
      "name": "Garden Haldi",
      "description": "Marigold-inspired styling and a relaxed outdoor setting."
    },
    {
      "name": "Intimate Haldi",
      "description": "A colourful home or small-venue celebration with your closest people."
    },
    {
      "name": "Haldi & welcome lunch",
      "description": "Bring the ceremony and a welcoming meal into one considered schedule."
    }
  ],
  "anniversaries": [
    {
      "name": "Intimate anniversary",
      "description": "A styled dinner and personal touches for a small gathering."
    },
    {
      "name": "Milestone celebration",
      "description": "Bring family and friends together to celebrate a special year."
    },
    {
      "name": "Surprise celebration",
      "description": "Discuss the reveal, decor and coordination around your surprise."
    }
  ],
  "weddings": [
    {
      "name": "Wedding ceremony",
      "description": "Discuss venue styling, guest flow and coordination for your ceremony."
    },
    {
      "name": "Wedding reception",
      "description": "A welcoming entrance, stage styling and an evening programme."
    },
    {
      "name": "Multi-day celebrations",
      "description": "Bring pre-wedding occasions, the wedding and reception into one plan."
    }
  ],
  "mehendi-sangeet": [
    {
      "name": "Mehendi afternoon",
      "description": "Comfortable seating, colourful details and time with your favourite people."
    },
    {
      "name": "Sangeet evening",
      "description": "A lively programme with stage, sound and performance coordination."
    },
    {
      "name": "Mehendi & Sangeet",
      "description": "Plan both celebrations with a connected theme and a thoughtful schedule."
    }
  ],
  "engagements": [
    {
      "name": "Intimate ring ceremony",
      "description": "A personal setting for the ceremony and your closest family."
    },
    {
      "name": "Engagement party",
      "description": "Decor, a photo setting and a celebration to mark your next chapter."
    },
    {
      "name": "Engagement & dinner",
      "description": "Connect the ring ceremony with a welcoming meal and guest arrangements."
    }
  ],
  "baby-showers": [
    {
      "name": "At-home baby shower",
      "description": "Soft styling and a comfortable gathering in a familiar space."
    },
    {
      "name": "Themed baby shower",
      "description": "A colour palette, cake table and photo corner around your chosen theme."
    },
    {
      "name": "Garden celebration",
      "description": "A relaxed outdoor gathering with seating and weather plans to discuss."
    }
  ],
  "housewarmings": [
    {
      "name": "At-home welcome",
      "description": "Welcoming decor, guest flow and practical arrangements for your new home."
    },
    {
      "name": "Housewarming lunch",
      "description": "Bring a shared meal and a relaxed gathering into one plan."
    },
    {
      "name": "Evening gathering",
      "description": "Warm lighting, a welcoming entrance and time to enjoy your new space."
    }
  ],
  "product-launches": [
    {
      "name": "Product reveal",
      "description": "A reveal moment, display styling and a programme around your product."
    },
    {
      "name": "Store opening",
      "description": "Discuss entrance decor, visitor flow and opening-day coordination."
    },
    {
      "name": "Brand gathering",
      "description": "A setting and event schedule shaped around your audience and goals."
    }
  ],
  "family-gatherings": [
    {
      "name": "Family reunion",
      "description": "A welcoming space and a flexible plan for different generations."
    },
    {
      "name": "Festive gathering",
      "description": "Seasonal styling, shared meals and activities to discuss together."
    },
    {
      "name": "Retirement celebration",
      "description": "Personal touches and a programme to celebrate a meaningful milestone."
    }
  ],
  "private-parties": [
    {
      "name": "Private dinner",
      "description": "Table styling, seating and a relaxed evening with your chosen guests."
    },
    {
      "name": "Graduation party",
      "description": "A personal theme and a celebration to mark the next chapter."
    },
    {
      "name": "Theme party",
      "description": "Bring your idea, preferred music and atmosphere into a tailored plan."
    }
  ]
};

export type EventService = typeof eventServices[number];
export const eventOptions = (slug: string) => options[slug] || [];
export const getEventService = (slug: string) => eventServices.find(service => service.slug === slug);
