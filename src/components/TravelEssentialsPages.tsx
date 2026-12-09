import Link from "next/link";
import { Check, Headphones, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { EssentialCards } from "@/components/EssentialCards";
import { essentialIcons } from "@/components/essential-icons";
import Footer from "@/components/Footer";
import TravelHeader from "@/components/TravelHeader";
import EssentialEnquiryForm from "@/components/EssentialEnquiryForm";
import EssentialMobileCta from "@/components/EssentialMobileCta";
import { essentialsBase, travelEssentials, type EssentialService } from "@/lib/travel-essentials";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { COMPANY } from "@/lib/company";
import "@/legacy-pages/travel-home.css";
import "./travel-essentials.css";

function AdvisorBand() {
  return <section className="te-advisor"><span className="te-advisor-icon"><Headphones size={32} strokeWidth={1.4}/></span><div><span className="te-kicker">A REAL PERSON. A LITTLE LESS PLANNING.</span><h2>Not sure where to start?</h2><p>One conversation can bring the details together.</p></div><a href={getWhatsAppUrl("Hello Zikhra! I would like help planning my flights, visa, stay or airport transfer.")} target="_blank" rel="noopener noreferrer" className="te-button te-button-light"><MessageCircle size={18}/> Talk to our team</a></section>;
}

export function TravelEssentialsHub() {
  return <div className="travel-home te-page"><TravelHeader essentials/><main>
    <section className="te-hero te-hub-hero"><img src={travelEssentials[1].image} srcSet={`${travelEssentials[1].image.replace("-1600.webp", "-800.webp")} 800w, ${travelEssentials[1].image} 1600w`} sizes="calc(100vw - 48px)" alt={travelEssentials[1].imageAlt} width={1600} height={700} fetchPriority="high"/><div className="te-hero-shade"/><div className="te-hero-inner"><nav className="te-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Travel essentials</span></nav><span className="te-eyebrow">THE LITTLE DETAILS. THOUGHTFULLY SORTED.</span><h1>Big plans.<br/><em>All the little details.</em></h1><p>Flights, visas, somewhere to stay and a ride when you land.<br className="te-desktop-break"/> One travel partner, every step of the way.</p><a href="#essential-services" className="te-button te-button-light">Find the help you need</a></div><span className="te-hero-caption"><MapPin size={15}/> From Bengaluru. To wherever life takes you.</span></section>
    <div className="te-container"><div className="te-confidence"><span><Check size={17}/> Plans around you</span><span><Headphones size={17}/> A real travel advisor</span><span><ShieldCheck size={17}/> Clear next steps</span><span><MessageCircle size={17}/> Easy to enquire</span></div>
      <section className="te-section" id="essential-services"><div className="te-section-heading"><div><span className="te-kicker">LESS TO THINK ABOUT. MORE TO LOOK FORWARD TO.</span><h2>Your journey.<br/><em>The details, taken care of.</em></h2></div><p>Pick what you need. Share a few details.<br/>We'll help you put the next step in place.</p></div><EssentialCards/></section>
      <section className="te-how"><div><span className="te-kicker">FROM A QUESTION TO A PLAN</span><h2>Simple from<br/><em>the very start.</em></h2><p>You bring the travel plans.<br/>We help connect the details.</p></div><div className="te-how-steps"><article><span><MessageCircle size={22}/></span><div><h3>Tell us what you need</h3><p>Choose a service and share your destination, dates and preferences.</p></div></article><article><span><Headphones size={22}/></span><div><h3>Talk it through with us</h3><p>Our team follows up to understand your plans and discuss suitable options.</p></div></article><article><span><Check size={22}/></span><div><h3>Review, then decide</h3><p>Check the quote, inclusions and applicable terms before confirming.</p></div></article></div></section>
      <AdvisorBand/>
    </div>
  </main><Footer/></div>;
}

export function EssentialServiceLanding({ service }: { service: EssentialService }) {
  const Icon = essentialIcons[service.slug];
  return <div className="travel-home te-page"><TravelHeader essentials/><main>
    <nav className="te-service-nav" aria-label="Travel essentials services">{travelEssentials.map(item => { const ItemIcon = essentialIcons[item.slug]; return <Link key={item.slug} href={`${essentialsBase}/${item.slug}`} aria-current={item.slug === service.slug ? "page" : undefined}><ItemIcon size={17}/>{item.name}</Link>; })}</nav>
    <section className="te-hero te-detail-hero"><img src={service.image} srcSet={`${service.image.replace("-1600.webp", "-800.webp")} 800w, ${service.image} 1600w`} sizes="calc(100vw - 48px)" alt={service.imageAlt} width={1600} height={700} style={{ objectPosition: service.position }} fetchPriority="high"/><div className="te-hero-shade"/><div className="te-hero-inner"><nav className="te-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={essentialsBase}>Travel essentials</Link><span>/</span><span>{service.name}</span></nav><span className="te-eyebrow">{service.eyebrow}</span><h1>{service.title}<br/><em>{service.accent}</em></h1><p>{service.description}</p><a href="#enquiry" className="te-button te-button-light">{service.cta}</a></div></section>
    <div className="te-container"><div className="te-detail-layout"><div className="te-detail-copy"><span className="te-service-mark"><Icon size={25} strokeWidth={1.4}/></span><span className="te-kicker">A LITTLE HELP GOES A LONG WAY</span><h2>Leave the details<br/><em>with us.</em></h2><p className="te-detail-intro">Thoughtful {service.name.toLowerCase()} support, with your journey at the centre.</p><ul className="te-feature-list">{service.features.map(feature => <li key={feature}><Check size={17}/>{feature}</li>)}</ul><div className="te-detail-points">{service.details.map(detail => <article key={detail.title}><h3>{detail.title}</h3><p>{detail.text}</p></article>)}</div><a href={`tel:${COMPANY.telephone}`} className="te-callout"><Headphones size={23}/><span>Prefer to talk it through?<strong>{COMPANY.phone}</strong></span></a></div><div className="te-form-column"><EssentialEnquiryForm key={service.slug} service={service}/></div></div>
      <section className="te-faq"><div><span className="te-kicker">BEFORE YOU SET OFF</span><h2>A few things<br/><em>you might ask.</em></h2></div><div>{service.faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section>
      <section className="te-section te-related"><div className="te-section-heading"><div><span className="te-kicker">BRING THE REST OF YOUR TRIP TOGETHER</span><h2>What else is<br/><em>on your list?</em></h2></div><Link href={essentialsBase} className="te-text-link">All travel essentials</Link></div><EssentialCards exclude={service.slug}/></section>
      <AdvisorBand/>
    </div>
  </main><Footer/><EssentialMobileCta name={service.name}/></div>;
}
