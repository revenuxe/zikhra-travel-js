import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventServicePage from "@/components/EventServicePage";
import { eventServices, getEventService, eventOptions } from "@/lib/event-services";
export function generateStaticParams(){return eventServices.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=getEventService(slug);return {title:service?"Plan "+service.name+" | Zikhra Events":"Event enquiry",alternates:{canonical:"/events/"+slug+"/booking"},robots:{index:false,follow:true}};}
export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{option?:string|string[]}>}){const [{slug},query]=await Promise.all([params,searchParams]);const service=getEventService(slug);if(!service)notFound();const selectedOption=eventOptions(slug).find(option=>option.name===query.option);return <EventServicePage service={service} booking selectedOption={selectedOption}/>;}
