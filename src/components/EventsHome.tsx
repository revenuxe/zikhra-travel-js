"use client";

import { useState } from "react";
import { BriefcaseBusiness, Cake, CalendarDays, Flower2, Heart, Home, LayoutGrid, MapPin, PartyPopper, Search, Sparkles, Users, Wallet } from "lucide-react";
import Link from "next/link";
import TravelHeader from "@/components/TravelHeader";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import "@/legacy-pages/travel-home.css";
import "./events-home.css";

const eventImage = (name: string) => `/events/${name}.webp`;
const celebration = eventImage("celebration-hero");
const collections = [
  { name: "All events", icon: LayoutGrid }, { name: "Birthdays", icon: Cake },
  { name: "Corporate", icon: BriefcaseBusiness }, { name: "Wedding festivities", icon: Flower2 },
  { name: "Anniversaries", icon: Heart }, { name: "More celebrations", icon: PartyPopper },
];
const occasions = [
  { name: "Birthdays", category: "Birthdays", tag: "Another year, more joy", description: "First birthdays, kids' parties and milestone celebrations, with a theme that feels like you.", image: eventImage("birthdays") },
  { name: "Corporate events", category: "Corporate", tag: "Bring your people together", description: "Conferences, annual days, team gatherings and award nights shaped around your business.", image: eventImage("corporate") },
  { name: "Haldi", category: "Wedding festivities", tag: "A little sunshine, a lot of love", description: "Marigold moments, joyful details and a vibrant setting for your Haldi celebration.", image: eventImage("haldi") },
  { name: "Anniversaries", category: "Anniversaries", tag: "Your story, celebrated", description: "Intimate dinners and milestone parties to honour the years you have shared.", image: eventImage("anniversaries") },
  { name: "Weddings", category: "Wedding festivities", tag: "A beautiful beginning", description: "Thoughtful wedding and reception planning, from the setting to the flow of your day.", image: eventImage("weddings") },
  { name: "Mehendi & Sangeet", category: "Wedding festivities", tag: "Colour, music & togetherness", description: "Welcoming spaces, lively evenings and personal touches for your pre-wedding festivities.", image: eventImage("mehendi-sangeet") },
  { name: "Engagements", category: "Wedding festivities", tag: "The start of something special", description: "Ring ceremonies and engagement parties for your next chapter together.", image: eventImage("engagements") },
  { name: "Baby showers", category: "More celebrations", tag: "Little moments, big love", description: "Soft palettes, playful themes and warm gatherings to welcome a new beginning.", image: eventImage("baby-showers") },
  { name: "Housewarmings", category: "More celebrations", tag: "New home, happy memories", description: "Bring family and friends together with a welcoming celebration in your new space.", image: eventImage("housewarmings") },
  { name: "Product launches", category: "Corporate", tag: "Make an impression", description: "Launches, store openings and brand gatherings with a clear purpose and a memorable setting.", image: eventImage("product-launches") },
  { name: "Family gatherings", category: "More celebrations", tag: "Together is a lovely place", description: "Reunions, festive get-togethers and retirement celebrations for your favourite people.", image: eventImage("family-gatherings") },
  { name: "Private parties", category: "More celebrations", tag: "Just because, beautifully done", description: "Dinner parties, graduation celebrations and personal occasions worth making time for.", image: eventImage("private-parties") },
];
const planner = collections.slice(1, 5);
const enquire = (occasion: string) => getWhatsAppUrl(`Hello Zikhra Events! I would like to plan ${occasion} in Bangalore. Please help with ideas, arrangements and a personalised quotation.`);

export default function EventsHome() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState("All events");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("Up to 50 guests");
  const [budget, setBudget] = useState("Still deciding");
  const [saved, setSaved] = useState<string[]>([]);
  const visible = occasions.filter(item => filter === "All events" || item.category === filter);
  const chat = enquire("an event");
  return <div className="travel-home events-home">
    <TravelHeader events />
    <main>
      <section className="th-hero"><img src={celebration} alt="A garden celebration with a floral stage, beautifully set tables and warm fairy lights" fetchPriority="high" /><div className="th-hero-shade" /><div className="th-hero-copy"><span className="events-brand">ZIKHRA EVENTS</span><span className="th-eyebrow">MORE THAN AN OCCASION</span><h1>Every celebration.<br />A memory worth <em>making.</em></h1><p>From intimate birthdays to grand beginnings.<br />Celebrate life's moments, with Zikhra by your side.</p><a href="#occasions"><PartyPopper size={18} /> Find your occasion</a></div><span className="th-hero-caption"><MapPin size={15} /> Thoughtfully planned in Bengaluru</span></section>
      <section id="services" className="th-planner" aria-label="Plan your event">
        <div className="th-tabs" role="group" aria-label="Event type">{planner.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)}><item.icon size={25} strokeWidth={1.4} />{item.name}</button>)}</div>
        <div className="th-planner-title"><h2>Your occasion. Your way.</h2><span>Made around you. Planned by us.</span></div>
        <form className="th-search" onSubmit={event => { event.preventDefault(); window.location.href = getWhatsAppUrl(`Hello Zikhra Events! Event: ${planner[selected].name}. Location or venue: ${venue.trim() || "Please help me choose in Bengaluru"}. Date: ${date || "Flexible"}. Guests: ${guests}. Budget: ${budget}. Please share ideas and a personalised quotation.`); }}>
          <label><span><MapPin size={14} /> Where?</span><input aria-label="Event location or venue" placeholder="Bengaluru, or your venue" value={venue} onChange={event => setVenue(event.target.value)} maxLength={150} /></label>
          <label><span><CalendarDays size={14} /> When?</span><div className="th-date-control"><span className="th-date-display" aria-hidden="true"><span>{date ? date.split("-").reverse().join("-") : "dd-mm-yyyy"}</span><CalendarDays size={16} /></span><input type="date" aria-label="Event date" value={date} onChange={event => setDate(event.target.value)} /></div></label>
          <label><span><Users size={14} /> How many guests?</span><select aria-label="Guest count" value={guests} onChange={event => setGuests(event.target.value)}>{["Up to 50 guests", "50–100 guests", "100–250 guests", "250–500 guests", "500+ guests", "Still deciding"].map(value => <option key={value}>{value}</option>)}</select></label>
          <label><span><Wallet size={14} /> Your budget?</span><select aria-label="Event budget" value={budget} onChange={event => setBudget(event.target.value)}>{["Still deciding", "Under \u20b950,000", "\u20b950,000 to \u20b91 lakh", "\u20b91 to 3 lakh", "\u20b93 to 5 lakh", "\u20b95 lakh+"].map(value => <option key={value}>{value}</option>)}</select></label>
          <button type="submit"><Search size={18} /> Plan my event</button>
        </form><p className="th-search-note">Personal touches <span>&middot;</span> No obligation <span>&middot;</span> Let's talk ideas</p>
      </section>
      <section className="th-container th-december"><a className="th-december-banner" href={chat} target="_blank" rel="noopener noreferrer"><img src={eventImage("celebration-hero")} alt="A beautifully styled celebration table" loading="lazy" /><div className="th-december-copy"><span className="th-december-eyebrow">THE CELEBRATION EDIT</span><h2>A little detail.<br /><em>A lasting impression.</em></h2><p>Your favourite colours. Your kind of music. A celebration that feels entirely yours.</p><span className="th-december-cta">Bring your ideas to life <span aria-hidden="true">&#8599;</span></span></div><span className="th-december-note">For the moments that matter.</span></a></section>
      <section className="th-container th-explore" id="occasions"><div className="th-section-heading"><div><span className="th-kicker">CELEBRATE, YOUR WAY</span><h2>Your next memory<br /><em>starts here.</em></h2><p>Big milestones, new beginnings and the joy of being together. Find your reason to celebrate.</p></div><a href={chat} target="_blank" rel="noopener noreferrer" className="th-custom-trip">Make it personal <span><Sparkles size={17} /></span></a></div>
        <div className="th-category-selector"><div className="th-filters" role="group" aria-label="Filter event categories">{collections.map(item => <button key={item.name} aria-pressed={filter === item.name} aria-controls="event-collection" onClick={() => setFilter(item.name)}><item.icon size={19} strokeWidth={1.5} /><span>{item.name}</span><span className="th-category-dot" aria-hidden="true" /></button>)}</div><p className="th-collection-count" role="status">{filter === "All events" ? "Explore every occasion" : filter}<span>{visible.length} ways to celebrate</span></p></div>
        <div className="th-grid" id="event-collection">{visible.map(item => <article className="th-card" key={item.name}><div className="th-card-photo"><img src={item.image} alt={`${item.name} celebration inspiration`} loading="lazy" decoding="async" /><span>{item.tag}</span><button aria-label={`${saved.includes(item.name) ? "Unsave" : "Save"} ${item.name}`} aria-pressed={saved.includes(item.name)} onClick={() => setSaved(previous => previous.includes(item.name) ? previous.filter(name => name !== item.name) : [...previous, item.name])}><Heart size={17} fill={saved.includes(item.name) ? "currentColor" : "none"} /></button></div><div className="th-card-copy"><span>{item.category}</span><h3 className="events-card-title">{item.name}</h3><p>{item.description}</p><a href={enquire(item.name)} target="_blank" rel="noopener noreferrer">Plan this event <span className="th-card-arrow" aria-hidden="true">&#8599;</span></a></div></article>)}</div>
        {saved.length > 0 && <p className="th-saved" role="status">Saved for this visit: {saved.join(", ")}</p>}
      </section>
      <section className="th-container events-details" aria-label="Event planning details">{[{ icon: Flower2, title: "Set the scene", text: "Discuss your theme, venue, decor and styling. We will help shape a setting around your occasion and budget." }, { icon: Users, title: "Bring it together", text: "Talk through catering, photography, entertainment and guest arrangements to find what your event needs." }, { icon: CalendarDays, title: "Enjoy your moment", text: "Agree on the schedule, arrangements and coordination in advance, so you can spend more time with your people." }].map(item => <article key={item.title}><item.icon size={28} strokeWidth={1.3} /><h3>{item.title}</h3><p>{item.text}</p></article>)}</section>
      <section className="th-container th-features"><div className="th-spiritual"><img src={eventImage("weddings")} alt="A wedding celebration with floral styling" loading="lazy" /><div><span className="th-kicker">FROM THE FIRST YES TO THE BIG DAY</span><h2>A beautiful beginning.<br />A celebration of you.</h2><p>Haldi, Mehendi, Sangeet, weddings and receptions. Let's bring your celebrations together with thoughtful details.</p><a className="th-light-button" href={enquire("wedding festivities")} target="_blank" rel="noopener noreferrer">Plan your wedding celebrations</a></div></div><div className="th-corporate"><BriefcaseBusiness size={30} strokeWidth={1.3} /><span className="th-kicker">BUSINESS, WITH A PERSONAL TOUCH</span><h2>Bring your team.<br /><em>Make your mark.</em></h2><p>From annual celebrations to conferences and product launches, tell us your goals and let's plan an event around them.</p><a className="th-dark-button" href={enquire("a corporate event")} target="_blank" rel="noopener noreferrer">Let's talk corporate events</a><div className="th-corporate-tags">Conferences <span>&middot;</span> Annual days <span>&middot;</span> Brand launches</div></div></section>
      <section className="th-container th-advisor"><WhatsAppIcon size={38} /><div><h2>A special occasion. One conversation away.</h2><p>Share your date, guest count and ideas. Let's make a plan together.</p></div><a href={chat} target="_blank" rel="noopener noreferrer" className="th-dark-button th-whatsapp-button"><WhatsAppIcon size={18} /> Chat on WhatsApp</a></section>
    </main><Footer /><nav className="th-mobile-nav" aria-label="Event quick navigation"><Link href="/events" aria-current="page"><Home size={20} />Events</Link><a href="#services"><CalendarDays size={20} />Plan</a><a href="#occasions"><PartyPopper size={20} />Explore</a><a href={chat} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />Let's talk</a></nav>
  </div>;
}
