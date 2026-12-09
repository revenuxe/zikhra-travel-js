"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, MapPin, Minus, Plane, Plus, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DepartureDatesNotice from '@/components/DepartureDatesNotice';
import { DepartureOption, FlightOptions } from '@/components/PackageFlightSelection';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { useTravelCatalogue, type TravelCatalogueData } from '@/lib/travel-cms';
import { readPackageBookingSelection, savePackageBookingSelection } from "@/lib/package-booking-selection";
import { matchingFlightOptions } from '@/lib/package-selection';
import { serviceImageSrcSet } from '@/lib/travel-images';
import { travellerSummary, type Travellers } from '@/lib/travel-packages';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const dateLabel = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function PackageDetail({ slug, initialCatalogue }: { slug: string; initialCatalogue?: TravelCatalogueData }) {
  const catalogue = useTravelCatalogue(initialCatalogue);
  const pkg = catalogue.packages.find(item => item.slug === slug);
  const [flightId, setFlightId] = useState('');
  const [departure, setDeparture] = useState('');
  const [city, setCity] = useState('');
  const [travellers, setTravellers] = useState<Travellers>({ adults: 2, children: 0, infants: 0, seniors: 0 });
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const saved = readPackageBookingSelection(slug);
    if (saved) for (const [key,value] of Object.entries(saved)) if (!query.has(key)) query.set(key,String(value));
    const count = (key: string, fallback: number, min = 0) => {
      const raw = query.get(key); const value = raw === null ? fallback : Number(raw);
      return Number.isInteger(value) ? Math.max(min, Math.min(20, value)) : fallback;
    };
    const adults = count('adults', 2, 1);
    setFlightId(query.get('flightId') || ''); setDeparture(query.get('departure') || '');
    setCity((query.get('city') || '').slice(0, 80));
    setTravellers({ adults, children: count('children', 0), infants: count('infants', 0), seniors: Math.min(adults, count('seniors', 0)) });
    savePackageBookingSelection(slug, { flightId: query.get('flightId') || '', departure: query.get('departure') || '', city: (query.get('city') || '').slice(0,80), adults, children: count('children',0), infants: count('infants',0), seniors: Math.min(adults,count('seniors',0)) });
    const clean = new URL(window.location.href);
    for (const key of ['flightId','departure','adults','children','infants','seniors','city']) clean.searchParams.delete(key);
    if (clean.href !== window.location.href) window.history.replaceState(window.history.state, '', clean.pathname + clean.search + clean.hash);
  }, [slug]);

  if (!pkg) return <><Header/><main className="mx-auto min-h-[60vh] max-w-3xl px-5 pb-16 pt-36"><Link href="/religious/umrah-hajj/bangalore/packages" className="text-sm underline">Back to packages</Link><h1 className="mt-6 font-display text-3xl">{catalogue.loading ? 'Loading your journey…' : catalogue.error ? 'Unable to load this package' : 'Package unavailable'}</h1><p className="mt-3 text-sm text-muted-foreground">{catalogue.error || (!catalogue.loading ? 'Explore our current packages or speak with Zikhra for help planning your journey.' : 'Your package details will appear shortly.')}</p>{catalogue.error&&<button onClick={()=>window.location.reload()} className="mt-5 underline">Retry</button>}</main><Footer/></>;

  const options = matchingFlightOptions(pkg);
  const option = options.find(item => item.id === flightId) || options[0];
  if (!option) return <><Header/><main className="px-5 pb-16 pt-36"><h1 className="font-display text-3xl">Package options unavailable</h1><Link href="/religious/umrah-hajj/bangalore/packages" className="mt-5 inline-block underline">Explore packages</Link></main><Footer/></>;
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const dates = option.dates.filter(date => date >= today).sort();
  const selectedDate = dates.includes(departure) ? departure : dates[0];
  const seats = selectedDate ? option.seatsByDate?.[selectedDate] : undefined;
  const soldOut = seats === 0;
  const category = catalogue.categories.find(item => item.id === pkg.category_id);
  const adultSubtotal = option.rate * travellers.adults;
  const adultLabel = `${travellers.adults} ${travellers.adults === 1 ? 'adult' : 'adults'}`;
  const departureCity = city.trim() || pkg.departure_city;
  const message = `Assalamu alaikum, I would like to book ${pkg.name}. Flight: ${option.airline}, ${money(option.rate)} per adult on ${pkg.sharing}. Departure: ${selectedDate ? dateLabel(selectedDate) : 'Please advise'}, from ${departureCity}. Travellers: ${travellerSummary(travellers)} (${travellers.seniors} seniors included in adults). Adult subtotal: ${money(option.rate * travellers.adults)}. Please confirm availability, child/infant fares, hotels and final booking terms.`;
  const contact = `/religious/umrah-hajj/bangalore/contact?${new URLSearchParams({ package: `${pkg.name} · ${option.airline}`, packageId: pkg.id, packageName: pkg.name, journey: /umrah/i.test(category?.name || '') ? 'Umrah' : category?.name || 'Travel enquiry', flightId: option.id, airline: option.airline, sharing: pkg.sharing, rate: String(option.rate), departure: selectedDate || '', city: departureCity, travellers: String(travellers.adults + travellers.children + travellers.infants), message })}#enquiry`;
  const bookButton = (className: string) => soldOut ? <button disabled className={`${className} cursor-not-allowed opacity-50`}>Sold out</button> : <Link prefetch={false} href={contact} className={className}>Book Now<ArrowUpRight size={17}/></Link>;
  const panel = 'min-w-0 max-w-full [overflow-wrap:anywhere] rounded-3xl border border-[#ddd5c7] bg-white p-5 shadow-[0_4px_20px_rgba(55,43,23,0.05)] sm:p-7';

  return <><Header/><main className="bg-[#f8f8f6] pb-32 pt-28 text-[#171717] lg:pb-16"><div className="mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6">
    <Link href={`/religious/umrah-hajj/bangalore/packages${category ? `?journey=${category.slug}` : ''}`} className="mb-5 inline-flex items-center gap-2 text-xs text-black/60"><ArrowLeft size={14}/>All {category?.name || 'packages'}</Link>
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#152e25]">
      <img src={pkg.image_url} srcSet={serviceImageSrcSet(pkg.image_url)} sizes="(min-width: 1200px) 1152px, 100vw" width={1200} height={650} fetchPriority="high" decoding="async" alt={pkg.image_alt} className="absolute inset-0 -z-20 h-full w-full object-cover"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#091e16]/95 via-[#091e16]/50 to-[#091e16]/10"/>
      <div className="flex min-h-80 flex-col justify-end p-6 pb-14 text-white sm:min-h-96 sm:p-10 sm:pb-16 lg:pb-10"><span className="mb-4 w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs backdrop-blur-sm">{category?.name || 'Zikhra journeys'}</span><h1 className="max-w-full whitespace-nowrap font-display text-[clamp(1rem,5.5vw,2.5rem)] leading-tight sm:text-[clamp(1.5rem,4.5vw,3.75rem)]">{pkg.name}</h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{pkg.description}</p></div>
    </section>
    <div className="relative z-10 -mt-8 grid min-w-0 lg:mt-6 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-8">
      <div className="order-last min-w-0 space-y-5 lg:order-first">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[
      { Icon: MapPin, label: 'Destinations', value: pkg.destinations },
      { Icon: Plane, label: 'Departure from', value: pkg.departure_city },
      { Icon: CalendarDays, label: 'Duration', value: pkg.duration_days ? `${pkg.duration_days} days` : 'As per travel plan' },
      { Icon: Users, label: 'Room sharing', value: pkg.sharing },
    ].map(({Icon,label,value})=><div key={label} className="rounded-2xl border border-black/10 bg-white p-4"><Icon size={17} className="mb-3 text-[#927447]"/><p className="text-[10px] uppercase tracking-wider text-black/45">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></div>)}</div>
        <section className={panel}><p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#927447]">Your journey, thoughtfully arranged</p><h2 className="font-display text-2xl">Package overview</h2><p className="mt-4 whitespace-pre-line text-sm leading-7 text-black/65">{pkg.description}</p></section>
        <section className={panel}><h2 className="font-display text-2xl">Hotels & accommodation</h2><p className="mt-4 whitespace-pre-line text-sm leading-7 text-black/65">{pkg.hotel_details || 'Our team will confirm hotel names, locations and distances with your quotation.'}</p><p className="mt-4 inline-block rounded-full bg-[#f3efe6] px-3 py-1.5 text-xs text-[#65512b]">{pkg.sharing}</p></section>
        <section className={panel}><h2 className="font-display text-2xl">What’s included</h2><ul className="mt-5 grid gap-4 sm:grid-cols-2">{pkg.inclusions.map((text,index)=><li key={index} className="flex gap-3 text-sm leading-6 text-black/70"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800"><Check size={12}/></span>{text}</li>)}</ul></section>
        {pkg.itinerary.length>0&&<section className={panel}><h2 className="font-display text-2xl">Your travel plan</h2><ol className="mt-5 space-y-5">{pkg.itinerary.map((text,index)=><li key={index} className="flex items-start gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3efe6] text-xs text-[#65512b]">{String(index+1).padStart(2,'0')}</span><p className="pt-1 text-sm leading-6 text-black/70">{text}</p></li>)}</ol></section>}
        {pkg.exclusions.length>0&&<section className={panel}><h2 className="font-display text-2xl">Not included</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-black/65">{pkg.exclusions.map((text,index)=><li key={index}>{text}</li>)}</ul></section>}
        <section className={panel}><h2 className="font-display text-2xl">Before you book</h2><p className="mt-4 whitespace-pre-line text-sm leading-7 text-black/65">{pkg.terms || 'Please confirm final availability, hotels, flight routing and booking terms with our team.'}</p></section>
      </div>
      <aside id="booking" aria-label="Plan your booking" className={`${panel} order-first mx-2 scroll-mt-28 !rounded-[1.25rem] !border-black/10 !shadow-[0_8px_24px_rgba(24,51,39,0.08)] lg:mx-0 lg:order-last lg:sticky lg:top-28`}>
        <h2 className="mb-4 font-display text-2xl">Plan your journey</h2>
        <div className="mb-6 rounded-2xl bg-[#eef5ef] p-4"><p className="text-xs text-black/55">Subtotal for {adultLabel}</p><p className="mt-1 text-3xl font-semibold tracking-tight text-[#173d2d]">{money(adultSubtotal)}</p><p className="mt-2 text-xs text-black/60">{money(option.rate)} per adult × {travellers.adults}</p><p className="mt-2 text-[11px] leading-relaxed text-black/50">{pkg.sharing}. Child and infant fares quoted separately.</p></div>
        <h3 className="mb-3 font-sans text-sm font-medium">Choose your flight <span className="font-normal text-black/50">· per adult</span></h3><FlightOptions layout="grid" options={options} selected={option.id} onSelect={id=>{setFlightId(id);setDeparture('');}}/>
        <div className="my-5">{dates.length ? <><p id="detail-departure" className="mb-2 text-xs text-black/55">Departure</p><Select value={selectedDate} onValueChange={setDeparture}><SelectTrigger aria-label="Package departure" aria-describedby="detail-departure" className="h-auto min-h-12 min-w-0 max-w-full rounded-xl border-black/15 px-3 py-3 text-base"><DepartureOption date={selectedDate!} seats={seats}/></SelectTrigger><SelectContent>{dates.map(date=><SelectItem key={date} value={date} textValue={dateLabel(date)}><DepartureOption date={date} seats={option.seatsByDate?.[date]}/></SelectItem>)}</SelectContent></Select></> : <DepartureDatesNotice packageName={pkg.name} airline={option.airline}/>}</div>
        <label className="block text-xs text-black/60">Your departure city<input maxLength={80} value={city || pkg.departure_city} onChange={e=>setCity(e.target.value)} className="mt-2 w-full min-w-0 rounded-xl border border-black/15 bg-white p-3 text-base text-black"/></label>
        <fieldset className="my-5 min-w-0"><legend className="mb-3 text-sm font-medium">Your travellers</legend><div className="grid min-w-0 grid-cols-2 gap-2.5">{([['adults','Adults','12 years & above','Adults (12+)'],['children','Children','2\u201311 years','Children (2\u201311)'],['infants','Infants','Under 2 years','Infants (under 2)'],['seniors','Seniors','Included in adults','Seniors, within adults']] as const).map(([key,label,hint,accessibleLabel])=><TravellerCounter key={key} label={label} hint={hint} accessibleLabel={accessibleLabel} value={travellers[key]} min={key==='adults'?1:0} max={key==='seniors'?travellers.adults:20} onChange={value=>setTravellers(current=>{const next={...current,[key]:value};next.seniors=Math.min(next.seniors,next.adults);return next;})}/>)}</div></fieldset>
        <div className="mb-5 flex flex-wrap justify-between gap-2 border-t border-black/10 pt-4 text-sm"><span className="text-black/55">{adultLabel} · subtotal</span><strong>{money(adultSubtotal)}</strong></div>
        {bookButton('flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0b241a] px-4 py-4 text-sm font-semibold text-white')}
        <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="mt-3 flex justify-center rounded-2xl border border-black/15 p-3 text-sm">Ask us on WhatsApp</a><p className="mt-3 text-[10px] leading-5 text-black/50">Availability and final price confirmed before booking. Child and infant fares quoted separately.</p>
      </aside>
    </div>
  </div></main><Footer/>
  <div aria-label="Quick booking" className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white px-4 pt-3 shadow-[0_-4px_24px_rgba(0,0,0,0.07)] lg:hidden" style={{paddingBottom:'max(12px, env(safe-area-inset-bottom))'}}><div className="mx-auto flex w-full min-w-0 max-w-6xl items-center gap-3"><div className="min-w-0 flex-1"><p className="text-[11px] text-black/55">{adultLabel} &middot; subtotal</p><p className="text-[clamp(1rem,5vw,1.25rem)] font-semibold text-[#172c22]">{money(adultSubtotal)}</p><p className="text-[10px] text-black/55">{travellers.children || travellers.infants ? "Child / infant fares extra" : `${money(option.rate)} per adult`}</p></div>{bookButton('flex w-[44%] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0b241a] px-3 py-3.5 text-sm font-semibold text-white')}</div></div>
  </>;
}

function TravellerCounter({label,hint,accessibleLabel,value,min,max,onChange}:{label:string;hint:string;accessibleLabel:string;value:number;min:number;max:number;onChange:(value:number)=>void}) {
  const update=(next:number)=>{if(Number.isInteger(next))onChange(Math.min(max,Math.max(min,next)));};
  return <div className="min-w-0 rounded-2xl border border-black/10 bg-[#fafaf7] p-3"><p className="text-xs font-medium">{label}</p><p className="mt-0.5 text-[10px] text-black/50">{hint}</p><div className="mt-3 flex min-w-0 items-center justify-between gap-1"><button type="button" aria-label={`Remove ${label}`} disabled={value<=min} onClick={()=>update(value-1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white disabled:opacity-30"><Minus size={13}/></button><input aria-label={accessibleLabel} type="number" inputMode="numeric" min={min} max={max} value={value} onChange={e=>update(Number(e.target.value))} className="h-9 w-8 min-w-0 appearance-none bg-transparent text-center text-base font-medium outline-none focus:ring-2 focus:ring-[#b59a62] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"/><button type="button" aria-label={`Add ${label}`} disabled={value>=max} onClick={()=>update(value+1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white disabled:opacity-30"><Plus size={13}/></button></div></div>;
}
