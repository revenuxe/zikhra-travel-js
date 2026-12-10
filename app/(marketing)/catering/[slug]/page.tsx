import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CateringServicePage from "@/components/CateringServicePage";
import { cateringServices, getCateringService } from "@/lib/catering-services";
import { pageOpenGraph, seoTitle } from "@/lib/seo";
export function generateStaticParams() { return cateringServices.map(({slug}) => ({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{ const {slug}=await params; const service=getCateringService(slug); if(!service)return {}; const title=service.name+" Catering in Bangalore | Zikhra Catering"; const description=service.description; return {title:seoTitle(title),description,alternates:{canonical:"/catering/"+slug},openGraph:pageOpenGraph({title,description,path:"/catering/"+slug,imageUrl:service.image})}; }
export default async function Page({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const service=getCateringService(slug); if(!service)notFound(); return <CateringServicePage service={service}/>; }
