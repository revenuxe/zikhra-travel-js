import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CateringServicePage from "@/components/CateringServicePage";
import { cateringServices, getCateringService, cateringOptions } from "@/lib/catering-services";
export function generateStaticParams(){return cateringServices.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=getCateringService(slug);return {title:service?"Plan "+service.name+" | Zikhra Catering":"Catering enquiry",alternates:{canonical:"/catering/"+slug+"/booking"},robots:{index:false,follow:true}};}
export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{option?:string|string[]}>}){const [{slug},query]=await Promise.all([params,searchParams]);const service=getCateringService(slug);if(!service)notFound();const selectedOption=cateringOptions(slug).find(option=>option.name===query.option);return <CateringServicePage service={service} booking selectedOption={selectedOption}/>;}
