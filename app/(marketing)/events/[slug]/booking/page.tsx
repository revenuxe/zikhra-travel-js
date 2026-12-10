import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventServicePage from "@/components/EventServicePage";
import { eventServices, getEventService } from "@/lib/event-services";
export function generateStaticParams(){return eventServices.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=getEventService(slug);return {title:service?"Plan "+service.name+" | Zikhra Events":"Event enquiry",alternates:{canonical:"/events/"+slug+"/booking"},robots:{index:false,follow:true}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=getEventService(slug);if(!service)notFound();return <EventServicePage service={service} booking/>;}
