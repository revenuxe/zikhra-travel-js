import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventServicePage from "@/components/EventServicePage";
import { eventServices, getEventService } from "@/lib/event-services";
import { pageOpenGraph, seoTitle } from "@/lib/seo";
export function generateStaticParams() { return eventServices.map(({slug}) => ({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{ const {slug}=await params; const service=getEventService(slug); if(!service)return {}; const title=service.name+" Event Planning in Bangalore | Zikhra Events"; const description=service.description; return {title:seoTitle(title),description,alternates:{canonical:"/events/"+slug},openGraph:pageOpenGraph({title,description,path:"/events/"+slug,imageUrl:service.image})}; }
export default async function Page({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const service=getEventService(slug); if(!service)notFound(); return <EventServicePage service={service}/>; }
