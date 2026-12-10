import type { Metadata } from "next";
import EventServicePage from "@/components/EventServicePage";
export const metadata:Metadata={title:"Event Services in Bangalore | Zikhra Events",description:"Explore birthday, wedding, corporate and private event planning services in Bengaluru.",alternates:{canonical:"/events/services"}};
export default function Page(){return <EventServicePage/>;}
