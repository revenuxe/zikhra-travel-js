"use client";

import { useState } from "react";
import { BriefcaseBusiness, Cake, CalendarDays, Heart, Home, LayoutGrid, MapPin, PartyPopper, Search, Users, Wallet, UtensilsCrossed, ChefHat } from "lucide-react";
import Link from "next/link";
import TravelHeader from "@/components/TravelHeader";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import "@/legacy-pages/travel-home.css";
import "./events-home.css";
import "./catering-home.css";

const cateringImage = (name: string) => `/catering/${name}.webp`;
const celebration = cateringImage("hero");
const cardSrcSet = (src: string) => `${src.replace(".webp", "-480.webp")} 480w, ${src} 800w`;
const collections = [
  { name: "All catering", icon: LayoutGrid }, { name: "Nikah", icon: Heart },
  { name: "Walima", icon: UtensilsCrossed }, { name: "Corporate", icon: BriefcaseBusiness },
  { name: "Celebrations", icon: Cake }, { name: "Family & festive", icon: Users },
];
const occasions = [
  { name: "Nikah", category: "Nikah", tag: "A meal for a new beginning", description: "Bring your families together over a thoughtful Nikah menu, from fragrant biryani to favourite starters.", image: cateringImage("nikah-service") },
  { name: "Walima", category: "Walima", tag: "A generous welcome", description: "Celebrate with a reception feast shaped around your traditions, preferences and guest list.", image: cateringImage("walima-service") },
  { name: "Corporate lunches", category: "Corporate", tag: "Good food, productive days", description: "Discuss team lunches, meeting meals and office gatherings with practical serving arrangements.", image: cateringImage("corporate-service") },
  { name: "Birthday parties", category: "Celebrations", tag: "A delicious reason to celebrate", description: "Crowd-pleasing starters, party bites and meal options for children's parties and milestone birthdays.", image: cateringImage("birthdays-service") },
  { name: "Weddings", category: "Celebrations", tag: "Your day, beautifully served", description: "Plan a wedding menu with starters, mains and desserts that complement your celebration.", image: cateringImage("weddings-service") },
  { name: "Engagements", category: "Celebrations", tag: "The first of many shared meals", description: "Intimate engagement dinners and larger family gatherings, with a menu made around your occasion.", image: cateringImage("engagements-service") },
  { name: "Conferences", category: "Corporate", tag: "Keep the day flowing", description: "Tea breaks, lunch buffets and refreshments planned around your conference or business event.", image: cateringImage("conferences-service") },
  { name: "Anniversaries", category: "Celebrations", tag: "Another chapter, another toast", description: "Celebrate the years together with a special dinner, family buffet and a sweet finish.", image: cateringImage("anniversaries-service") },
  { name: "Housewarmings", category: "Family & festive", tag: "A warm welcome home", description: "Welcome friends and neighbours with comforting favourites and a meal suited to your new space.", image: cateringImage("housewarmings-service") },
  { name: "Family gatherings", category: "Family & festive", tag: "Come together over good food", description: "Reunions, festive meals and family get-togethers with dishes everyone can enjoy.", image: cateringImage("family-service") },
  { name: "Baby showers", category: "Celebrations", tag: "Sweet beginnings", description: "Light bites, a shared meal and delightful desserts for a warm celebration with loved ones.", image: cateringImage("baby-showers-service") },
  { name: "Iftar gatherings", category: "Family & festive", tag: "An evening of togetherness", description: "Discuss dates, refreshments, starters and dinner options for your Iftar gathering.", image: cateringImage("iftar-service") },
];
const planner = collections.slice(1, 5);
const enquire = (occasion: string) => getWhatsAppUrl(`Hello Zikhra Catering! I would like to arrange catering for ${occasion} in Bangalore. Please help with menu options, serving arrangements and a personalised quotation.`);

export default function CateringHome() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState("All catering");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("Up to 50 guests");
  const [budget, setBudget] = useState("Still deciding");
  const [saved, setSaved] = useState<string[]>([]);
  const visible = occasions.filter(item => filter === "All catering" || item.category === filter);
  const chat = enquire("my occasion");
  return <div className="travel-home events-home catering-home">
    <TravelHeader catering />
    <main>
      <section className="th-hero"><img src={celebration} srcSet="/catering/hero-768.webp 768w, /catering/hero.webp 1536w" sizes="(max-width: 700px) 100vw, 1536px" width={1536} height={1024} alt="An Indian catering buffet with biryani, curries and breads in brass serving dishes" fetchPriority="high" /><div className="th-hero-shade" /><div className="th-hero-copy"><span className="events-brand">ZIKHRA CATERING</span><span className="th-eyebrow">MORE THAN A MEAL</span><h1>Every gathering.<br />A flavour worth <em>sharing.</em></h1><p>From Nikah and Walima to your next team lunch.<br />Bring everyone together, with Zikhra Catering.</p><a href="#occasions"><UtensilsCrossed size={18} /> Find your occasion</a></div><span className="th-hero-caption"><MapPin size={15} /> Thoughtful catering in Bengaluru</span></section>
      <section id="services" className="th-planner" aria-label="Plan your catering">
        <div className="th-tabs" role="group" aria-label="Catering occasion">{planner.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)}><item.icon size={25} strokeWidth={1.4} />{item.name}</button>)}</div>
        <div className="th-planner-title"><h2>Your occasion. Your menu.</h2><span>Good food starts with a conversation.</span></div>
        <form className="th-search" onSubmit={event => { event.preventDefault(); window.location.href = getWhatsAppUrl(`Hello Zikhra Catering! Catering occasion: ${planner[selected].name}. Location or venue: ${venue.trim() || "Please help me choose in Bengaluru"}. Date: ${date || "Flexible"}. Guests: ${guests}. Budget: ${budget}. Please share menu options and a personalised catering quotation.`); }}>
          <label><span><MapPin size={14} /> Where?</span><input aria-label="Catering location or venue" placeholder="Bengaluru, or your venue" value={venue} onChange={event => setVenue(event.target.value)} maxLength={150} /></label>
          <label><span><CalendarDays size={14} /> When?</span><div className="th-date-control"><span className="th-date-display" aria-hidden="true"><span>{date ? date.split("-").reverse().join("-") : "dd-mm-yyyy"}</span><CalendarDays size={16} /></span><input type="date" aria-label="Catering date" value={date} onChange={event => setDate(event.target.value)} /></div></label>
          <label><span><Users size={14} /> How many guests?</span><select aria-label="Guest count" value={guests} onChange={event => setGuests(event.target.value)}>{["Up to 50 guests", "50–100 guests", "100–250 guests", "250–500 guests", "500+ guests", "Still deciding"].map(value => <option key={value}>{value}</option>)}</select></label>
          <label><span><Wallet size={14} /> Your budget?</span><select aria-label="Catering budget" value={budget} onChange={event => setBudget(event.target.value)}>{["Still deciding", "Under \u20b950,000", "\u20b950,000 to \u20b91 lakh", "\u20b91 to 3 lakh", "\u20b93 to 5 lakh", "\u20b95 lakh+"].map(value => <option key={value}>{value}</option>)}</select></label>
          <button type="submit"><Search size={18} /> Plan my catering</button>
        </form><p className="th-search-note">Personalised menus <span>&middot;</span> No obligation <span>&middot;</span> Let's talk food</p>
      </section>
      <section className="th-container th-december"><a className="th-december-banner" href={chat} target="_blank" rel="noopener noreferrer"><img src={cateringImage("hero")} alt="An inviting buffet with Indian dishes ready to serve" loading="lazy" /><div className="th-december-copy"><span className="th-december-eyebrow">THE CATERING EDIT</span><h2>Good company.<br /><em>Even better food.</em></h2><p>Favourite flavours, generous spreads and thoughtful service. A menu that brings your occasion to life.</p><span className="th-december-cta">Let's talk about your menu <span aria-hidden="true">&#8599;</span></span></div><span className="th-december-note">Made for sharing.</span></a></section>
      <section className="th-container th-explore" id="occasions"><div className="th-section-heading"><div><span className="th-kicker">CATERING, YOUR WAY</span><h2>Every occasion.<br /><em>Something delicious.</em></h2><p>Wedding feasts, working lunches and family favourites. Find the catering that fits your gathering.</p></div><a href={chat} target="_blank" rel="noopener noreferrer" className="th-custom-trip">Make it personal <span><ChefHat size={17} /></span></a></div>
        <div className="th-category-selector"><div className="th-filters" role="group" aria-label="Filter catering categories">{collections.map(item => <button key={item.name} aria-pressed={filter === item.name} aria-controls="catering-collection" onClick={() => setFilter(item.name)}><item.icon size={19} strokeWidth={1.5} /><span>{item.name}</span><span className="th-category-dot" aria-hidden="true" /></button>)}</div><p className="th-collection-count" role="status">{filter === "All catering" ? "Explore every occasion" : filter}<span>{visible.length} occasions to cater</span></p></div>
        <div className="th-grid" id="catering-collection">{visible.map(item => <article className="th-card" key={item.name}><div className="th-card-photo"><img src={item.image} srcSet={cardSrcSet(item.image)} sizes="(max-width: 700px) calc((100vw - 48px) / 2), (max-width: 1050px) 45vw, 400px" width={800} height={1200} alt={`${item.name} gathering with professional catering service`} loading="lazy" decoding="async" /><span>{item.tag}</span><button aria-label={`${saved.includes(item.name) ? "Unsave" : "Save"} ${item.name}`} aria-pressed={saved.includes(item.name)} onClick={() => setSaved(previous => previous.includes(item.name) ? previous.filter(name => name !== item.name) : [...previous, item.name])}><Heart size={17} fill={saved.includes(item.name) ? "currentColor" : "none"} /></button></div><div className="th-card-copy"><span>{item.category}</span><h3 className="events-card-title">{item.name}</h3><p>{item.description}</p><a href={enquire(item.name)} target="_blank" rel="noopener noreferrer">Discuss this menu <span className="th-card-arrow" aria-hidden="true">&#8599;</span></a></div></article>)}</div>
        {saved.length > 0 && <p className="th-saved" role="status">Saved for this visit: {saved.join(", ")}</p>}
      </section>
      <section className="th-container events-details" aria-label="How catering planning works">{[{ icon: ChefHat, title: "Make the menu yours", text: "Share your preferred dishes, vegetarian or non-vegetarian choices and any dietary needs. We will discuss a menu around your gathering." }, { icon: Users, title: "Choose how to serve", text: "Talk through buffet service, plated meals or packed lunches, along with your venue, guest count and timing." }, { icon: CalendarDays, title: "Agree on the details", text: "Confirm the menu, quantities, service arrangements and quote before your date, so everyone knows what is included." }].map(item => <article key={item.title}><item.icon size={28} strokeWidth={1.3} /><h3>{item.title}</h3><p>{item.text}</p></article>)}</section>
      <section className="th-container th-features"><div className="th-spiritual"><img src={cateringImage("walima")} alt="An abundant wedding buffet with biryani, kebabs and Indian curries" loading="lazy" decoding="async" /><div><span className="th-kicker">NIKAH, WALIMA &amp; WEDDING FEASTS</span><h2>A beautiful beginning.<br />A meal to remember.</h2><p>From an intimate Nikah to a grand Walima, discuss biryani, starters, mains and desserts for the people you love.</p><a className="th-light-button" href={enquire("Nikah and Walima")} target="_blank" rel="noopener noreferrer">Plan your wedding menu</a></div></div><div className="th-corporate"><BriefcaseBusiness size={30} strokeWidth={1.3} /><span className="th-kicker">GOOD FOOD FOR YOUR WORKING DAY</span><h2>Feed your team.<br /><em>Fuel the occasion.</em></h2><p>Office lunches, conference refreshments and company celebrations. Let's build a catering plan around your schedule and team.</p><a className="th-dark-button" href={enquire("a corporate gathering")} target="_blank" rel="noopener noreferrer">Let's talk corporate catering</a><div className="th-corporate-tags">Team lunches <span>&middot;</span> Conferences <span>&middot;</span> Office celebrations</div></div></section>
      <section className="th-container th-advisor"><WhatsAppIcon size={38} /><div><h2>Your next gathering. One conversation away.</h2><p>Share your occasion, date and guest count. Let's put a menu together.</p></div><a href={chat} target="_blank" rel="noopener noreferrer" className="th-dark-button th-whatsapp-button"><WhatsAppIcon size={18} /> Chat on WhatsApp</a></section>
    </main><Footer /><nav className="th-mobile-nav" aria-label="Catering quick navigation"><Link href="/catering" aria-current="page"><Home size={20} />Catering</Link><a href="#services"><CalendarDays size={20} />Plan</a><a href="#occasions"><PartyPopper size={20} />Explore</a><a href={chat} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} />Let's talk</a></nav>
  </div>;
}
