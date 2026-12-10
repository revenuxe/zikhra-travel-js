const cateringImage = (name: string) => `/catering/${name}.webp`;
export const cateringServices = [
  { slug: "nikah", name: "Nikah", category: "Nikah", tag: "A meal for a new beginning", description: "Bring your families together over a thoughtful Nikah menu, from fragrant biryani to favourite starters.", image: cateringImage("nikah-service") },
  { slug: "walima", name: "Walima", category: "Walima", tag: "A generous welcome", description: "Celebrate with a reception feast shaped around your traditions, preferences and guest list.", image: cateringImage("walima-service") },
  { slug: "corporate-lunches", name: "Corporate lunches", category: "Corporate", tag: "Good food, productive days", description: "Discuss team lunches, meeting meals and office gatherings with practical serving arrangements.", image: cateringImage("corporate-service") },
  { slug: "birthday-parties", name: "Birthday parties", category: "Celebrations", tag: "A delicious reason to celebrate", description: "Crowd-pleasing starters, party bites and meal options for children's parties and milestone birthdays.", image: cateringImage("birthdays-service") },
  { slug: "weddings", name: "Weddings", category: "Celebrations", tag: "Your day, beautifully served", description: "Plan a wedding menu with starters, mains and desserts that complement your celebration.", image: cateringImage("weddings-service") },
  { slug: "engagements", name: "Engagements", category: "Celebrations", tag: "The first of many shared meals", description: "Intimate engagement dinners and larger family gatherings, with a menu made around your occasion.", image: cateringImage("engagements-service") },
  { slug: "conferences", name: "Conferences", category: "Corporate", tag: "Keep the day flowing", description: "Tea breaks, lunch buffets and refreshments planned around your conference or business event.", image: cateringImage("conferences-service") },
  { slug: "anniversaries", name: "Anniversaries", category: "Celebrations", tag: "Another chapter, another toast", description: "Celebrate the years together with a special dinner, family buffet and a sweet finish.", image: cateringImage("anniversaries-service") },
  { slug: "housewarmings", name: "Housewarmings", category: "Family & festive", tag: "A warm welcome home", description: "Welcome friends and neighbours with comforting favourites and a meal suited to your new space.", image: cateringImage("housewarmings-service") },
  { slug: "family-gatherings", name: "Family gatherings", category: "Family & festive", tag: "Come together over good food", description: "Reunions, festive meals and family get-togethers with dishes everyone can enjoy.", image: cateringImage("family-service") },
  { slug: "baby-showers", name: "Baby showers", category: "Celebrations", tag: "Sweet beginnings", description: "Light bites, a shared meal and delightful desserts for a warm celebration with loved ones.", image: cateringImage("baby-showers-service") },
  { slug: "iftar-gatherings", name: "Iftar gatherings", category: "Family & festive", tag: "An evening of togetherness", description: "Discuss dates, refreshments, starters and dinner options for your Iftar gathering.", image: cateringImage("iftar-service") },
  { slug: "private-parties", name: "Private parties", category: "Celebrations", tag: "Your people. Your favourite flavours.", description: "Party bites, shared dinners and sweet finishes for private celebrations with your favourite people.", image: cateringImage("celebrations") },
  { slug: "festive-gatherings", name: "Festive gatherings", category: "Family & festive", tag: "A feast for time together", description: "Bring family and friends together over festive favourites, generous sharing dishes and welcoming service.", image: cateringImage("family") },
];

export type CateringService = typeof cateringServices[number];
export type CateringOption = { name: string; description: string; image: string; imageAlt: string };
const options: Record<string, CateringOption[]> = {
  "nikah": [
    {
      "name": "Nikah Catering Package",
      "description": "A small family meal with favourite dishes and serving arrangements suited to your ceremony.",
      "image": "/catering/nikah-service.webp",
      "imageAlt": "Nikah Catering Package inspiration"
    },
    {
      "name": "Nikah biryani feast",
      "description": "Discuss fragrant biryani, accompaniments and portions around your guest list.",
      "image": "/catering/nikah.webp",
      "imageAlt": "Nikah biryani feast catering inspiration"
    },
    {
      "name": "Nikah family buffet",
      "description": "A welcoming buffet with starters, mains and breads for your families to share.",
      "image": "/catering/nikah-event.webp",
      "imageAlt": "Nikah family buffet catering inspiration"
    },
    {
      "name": "Nikah sweet table",
      "description": "Choose a sweet finish with desserts and refreshments to complement your Nikah meal.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Nikah sweet table catering inspiration"
    }
  ],
  "walima": [
    {
      "name": "Walima Catering Package",
      "description": "A reception spread shaped around your family traditions, menu preferences and guest count.",
      "image": "/catering/walima-service.webp",
      "imageAlt": "Walima Catering Package inspiration"
    },
    {
      "name": "Walima biryani buffet",
      "description": "Discuss biryani varieties, starters and sides for a generous reception meal.",
      "image": "/catering/walima.webp",
      "imageAlt": "Walima biryani buffet catering inspiration"
    },
    {
      "name": "Walima served dinner",
      "description": "Plan your courses, table arrangements and serving needs for a seated reception.",
      "image": "/catering/walima-event.webp",
      "imageAlt": "Walima served dinner catering inspiration"
    },
    {
      "name": "Walima desserts & tea",
      "description": "Round off the reception with a dessert selection and refreshments to discuss with the team.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Walima desserts & tea catering inspiration"
    }
  ],
  "corporate-lunches": [
    {
      "name": "Office lunch buffet",
      "description": "A practical team lunch with vegetarian and non-vegetarian choices to discuss.",
      "image": "/catering/corporate-service.webp",
      "imageAlt": "Office lunch buffet catering inspiration"
    },
    {
      "name": "Packed team lunches",
      "description": "Discuss individual meal portions, packaging and delivery timings for your working day.",
      "image": "/catering/corporate.webp",
      "imageAlt": "Packed team lunches catering inspiration"
    },
    {
      "name": "Executive working lunch",
      "description": "A considered menu and serving plan for meetings with colleagues, clients or partners.",
      "image": "/catering/conferences-service.webp",
      "imageAlt": "Executive working lunch catering inspiration"
    },
    {
      "name": "Office celebration spread",
      "description": "Bring your team together over party bites, a shared meal and dessert.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Office celebration spread catering inspiration"
    }
  ],
  "birthday-parties": [
    {
      "name": "Kids' party menu",
      "description": "Party bites, mild flavours and serving portions planned around younger guests.",
      "image": "/catering/birthdays-service.webp",
      "imageAlt": "Kids' party menu catering inspiration"
    },
    {
      "name": "Birthday family buffet",
      "description": "A relaxed buffet with favourite mains and sides for family and friends.",
      "image": "/catering/family.webp",
      "imageAlt": "Birthday family buffet catering inspiration"
    },
    {
      "name": "Milestone birthday dinner",
      "description": "A special meal, welcoming table service and a menu shaped around the guest of honour.",
      "image": "/catering/anniversaries-service.webp",
      "imageAlt": "Milestone birthday dinner catering inspiration"
    },
    {
      "name": "Birthday dessert table",
      "description": "Discuss cakes, bite-sized desserts and a sweet display to complement the party.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Birthday dessert table catering inspiration"
    }
  ],
  "weddings": [
    {
      "name": "Wedding lunch buffet",
      "description": "A wedding meal with starters, mains and accompaniments chosen around your celebration.",
      "image": "/catering/weddings-service.webp",
      "imageAlt": "Wedding lunch buffet catering inspiration"
    },
    {
      "name": "Wedding reception dinner",
      "description": "Plan a reception dinner with a welcoming spread and serving arrangements for your guests.",
      "image": "/catering/walima-event.webp",
      "imageAlt": "Wedding reception dinner catering inspiration"
    },
    {
      "name": "Traditional wedding feast",
      "description": "Discuss family favourites, regional dishes and service preferences for your wedding meal.",
      "image": "/catering/nikah.webp",
      "imageAlt": "Traditional wedding feast catering inspiration"
    },
    {
      "name": "Wedding sweets & refreshments",
      "description": "Add a sweet finish, tea and refreshments around the flow of your wedding day.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Wedding sweets & refreshments catering inspiration"
    }
  ],
  "engagements": [
    {
      "name": "Intimate engagement dinner",
      "description": "A relaxed meal with your closest family, favourite dishes and thoughtful table service.",
      "image": "/catering/engagements-service.webp",
      "imageAlt": "Intimate engagement dinner catering inspiration"
    },
    {
      "name": "Engagement lunch buffet",
      "description": "A daytime buffet planned around the ring ceremony, venue and guest count.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Engagement lunch buffet catering inspiration"
    },
    {
      "name": "Engagement party bites",
      "description": "Discuss starters, small plates and refreshments for a welcoming engagement gathering.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Engagement party bites catering inspiration"
    },
    {
      "name": "Engagement dessert table",
      "description": "A sweet selection and drinks to share after your ring ceremony.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Engagement dessert table catering inspiration"
    }
  ],
  "conferences": [
    {
      "name": "Conference lunch buffet",
      "description": "Keep delegates refreshed with a lunch menu and service timed around your programme.",
      "image": "/catering/conferences-service.webp",
      "imageAlt": "Conference lunch buffet catering inspiration"
    },
    {
      "name": "Tea-break refreshments",
      "description": "Tea, coffee and light bites planned around your meeting or conference breaks.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Tea-break refreshments catering inspiration"
    },
    {
      "name": "Delegate meal boxes",
      "description": "Discuss individual lunch portions, packaging and handover arrangements for your attendees.",
      "image": "/catering/corporate.webp",
      "imageAlt": "Delegate meal boxes catering inspiration"
    },
    {
      "name": "Conference dinner",
      "description": "Bring delegates and colleagues together after the programme over a considered dinner.",
      "image": "/catering/corporate-service.webp",
      "imageAlt": "Conference dinner catering inspiration"
    }
  ],
  "anniversaries": [
    {
      "name": "Anniversary dinner",
      "description": "A personal dinner with favourite dishes and service suited to your celebration.",
      "image": "/catering/anniversaries-service.webp",
      "imageAlt": "Anniversary dinner catering inspiration"
    },
    {
      "name": "Family anniversary buffet",
      "description": "A shared meal for the generations, with a menu and quantities planned around your family.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Family anniversary buffet catering inspiration"
    },
    {
      "name": "Anniversary garden lunch",
      "description": "A relaxed daytime meal with practical serving arrangements for an outdoor gathering.",
      "image": "/catering/engagements-service.webp",
      "imageAlt": "Anniversary garden lunch catering inspiration"
    },
    {
      "name": "Anniversary sweet table",
      "description": "Celebrate another chapter with a dessert selection and welcoming refreshments.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Anniversary sweet table catering inspiration"
    }
  ],
  "housewarmings": [
    {
      "name": "Housewarming lunch",
      "description": "A warm welcome with comforting dishes and service suited to your new space.",
      "image": "/catering/housewarmings-service.webp",
      "imageAlt": "Housewarming lunch catering inspiration"
    },
    {
      "name": "Housewarming family buffet",
      "description": "A buffet of family favourites with quantities and guest flow discussed in advance.",
      "image": "/catering/family.webp",
      "imageAlt": "Housewarming family buffet catering inspiration"
    },
    {
      "name": "Housewarming dinner",
      "description": "Welcome your guests over an evening meal with mains, sides and a sweet finish.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Housewarming dinner catering inspiration"
    },
    {
      "name": "Welcome snacks & tea",
      "description": "Light bites, tea and refreshments for visitors coming to see your new home.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Welcome snacks & tea catering inspiration"
    }
  ],
  "family-gatherings": [
    {
      "name": "Family reunion meal",
      "description": "Bring generations together over familiar favourites and a relaxed serving plan.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Family reunion meal catering inspiration"
    },
    {
      "name": "Festive family buffet",
      "description": "A generous spread of mains, breads and accompaniments for a festive gathering.",
      "image": "/catering/family.webp",
      "imageAlt": "Festive family buffet catering inspiration"
    },
    {
      "name": "Family garden lunch",
      "description": "A welcoming daytime meal with a menu and serving plan suited to your outdoor space.",
      "image": "/catering/housewarmings-service.webp",
      "imageAlt": "Family garden lunch catering inspiration"
    },
    {
      "name": "Family sweets & snacks",
      "description": "A selection of sweets, snacks and refreshments for time together with your loved ones.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Family sweets & snacks catering inspiration"
    }
  ],
  "baby-showers": [
    {
      "name": "Baby shower brunch",
      "description": "Light dishes and a shared daytime meal for a relaxed celebration with loved ones.",
      "image": "/catering/baby-showers-service.webp",
      "imageAlt": "Baby shower brunch catering inspiration"
    },
    {
      "name": "Baby shower lunch",
      "description": "A welcoming lunch with vegetarian and non-vegetarian preferences to discuss.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Baby shower lunch catering inspiration"
    },
    {
      "name": "Baby shower party bites",
      "description": "Small plates and refreshments for an intimate gathering with family and friends.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Baby shower party bites catering inspiration"
    },
    {
      "name": "Baby shower dessert table",
      "description": "A gentle sweet finish with desserts and presentation ideas around your theme.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Baby shower dessert table catering inspiration"
    }
  ],
  "iftar-gatherings": [
    {
      "name": "Family Iftar spread",
      "description": "Discuss dates, drinks and starters for a warm gathering around the Iftar table.",
      "image": "/catering/iftar-service.webp",
      "imageAlt": "Family Iftar spread catering inspiration"
    },
    {
      "name": "Community Iftar buffet",
      "description": "A shared spread with portions, serving times and guest arrangements planned together.",
      "image": "/catering/iftar-event.webp",
      "imageAlt": "Community Iftar buffet catering inspiration"
    },
    {
      "name": "Iftar & dinner",
      "description": "Bring refreshments, starters and a full evening meal into one considered menu.",
      "image": "/catering/nikah-event.webp",
      "imageAlt": "Iftar & dinner catering inspiration"
    },
    {
      "name": "Iftar sweets & refreshments",
      "description": "Plan a sweet selection and refreshing drinks to complement your evening gathering.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Iftar sweets & refreshments catering inspiration"
    }
  ],
  "private-parties": [
    {
      "name": "Private Party Catering Package",
      "description": "A personal party menu with starters, a shared meal and service planned around your guests.",
      "image": "/catering/celebrations.webp",
      "imageAlt": "Private Party Catering Package catering inspiration"
    },
    {
      "name": "Private dinner buffet",
      "description": "Discuss favourite mains, sides and portions for a relaxed dinner with your chosen guests.",
      "image": "/catering/family.webp",
      "imageAlt": "Private dinner buffet catering inspiration"
    },
    {
      "name": "Garden party lunch",
      "description": "A welcoming daytime meal and serving arrangements suited to an outdoor gathering.",
      "image": "/catering/engagements-service.webp",
      "imageAlt": "Garden party lunch catering inspiration"
    },
    {
      "name": "Party desserts & refreshments",
      "description": "A sweet selection and refreshments to complement your private celebration.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Party desserts & refreshments catering inspiration"
    }
  ],
  "festive-gatherings": [
    {
      "name": "Festive Catering Package",
      "description": "A festive menu of familiar favourites, sharing dishes and service for your gathering.",
      "image": "/catering/family.webp",
      "imageAlt": "Festive Catering Package catering inspiration"
    },
    {
      "name": "Festive family buffet",
      "description": "Bring generations together over a generous buffet with dishes and quantities agreed in advance.",
      "image": "/catering/family-service.webp",
      "imageAlt": "Festive family buffet catering inspiration"
    },
    {
      "name": "Festive lunch gathering",
      "description": "Plan a relaxed celebration lunch with practical serving arrangements for your venue.",
      "image": "/catering/housewarmings-service.webp",
      "imageAlt": "Festive lunch gathering catering inspiration"
    },
    {
      "name": "Festive sweets & snacks",
      "description": "Discuss festive sweets, savoury bites and refreshments for visitors and loved ones.",
      "image": "/catering/desserts.webp",
      "imageAlt": "Festive sweets & snacks catering inspiration"
    }
  ]
};

export const cateringOptions = (slug: string) => options[slug] || [];
export const getCateringService = (slug: string) => cateringServices.find(service => service.slug === slug);
