"use client";
import { useEffect, useState } from "react";
import { optimizeCategoryImage } from "@/lib/travel-images";
import { flightSchema, type CmsCategory, type CmsPackage, type TravelCatalogueData } from "@/lib/travel-cms-model";
export { flightSchema } from "@/lib/travel-cms-model";
export type { CmsCategory, CmsPackage, FlightOption, TravelCatalogueData } from "@/lib/travel-cms-model";
export const slugify = (s:string)=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
let cached: { data: TravelCatalogueData; savedAt: number } | undefined;
let pending: Promise<TravelCatalogueData> | undefined;
const recent = () => cached && Date.now() - cached.savedAt < 60_000 ? cached.data : undefined;
async function fetchCatalogue(): Promise<TravelCatalogueData> {
 if(recent())return recent()!;
 if(pending)return pending;
 pending=(async()=>{
  const {getSupabaseClient}=await import('@/integrations/supabase/client');
  const client=getSupabaseClient();if(!client)throw Error('Unable to connect to packages.');
  const [c,p]=await Promise.all([client.from('travel_categories').select('*').eq('published',true).order('sort_order').order('name'),client.from('travel_packages').select('*').eq('published',true).order('sort_order').order('name')]);
  if(c.error||p.error)throw Error('Packages could not be loaded. Please try again.');
  const data={categories:c.data??[],packages:(p.data??[]).filter(item=>flightSchema.safeParse(item.options).success)};
  cached={data,savedAt:Date.now()};return data;
 })();
 try{return await pending;}finally{pending=undefined;}
}
export function useTravelCatalogue(initial?: TravelCatalogueData) {
 const [snapshot]=useState(()=>initial??recent());
 const [categories,setCategories]=useState<CmsCategory[]>(snapshot?.categories ?? []);const [packages,setPackages]=useState<CmsPackage[]>(snapshot?.packages ?? []);const [loading,setLoading]=useState(!snapshot);const [error,setError]=useState('');
 useEffect(()=>{
  if(initial){cached={data:initial,savedAt:Date.now()};setCategories(initial.categories);setPackages(initial.packages);setLoading(false);setError('');return;}
  let alive=true;
  fetchCatalogue().then(data=>{if(alive){setCategories(data.categories);setPackages(data.packages);setLoading(false);setError('');}}).catch(()=>{if(alive){setError('Packages could not be loaded. Please try again.');setLoading(false);}});
  return()=>{alive=false;};
 },[initial]);
 return {categories: categories.map(optimizeCategoryImage),packages,loading,error};
}

