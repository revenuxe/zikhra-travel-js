import type { Metadata } from "next";
import CateringServicePage from "@/components/CateringServicePage";
export const metadata:Metadata={title:"Catering Services in Bangalore | Zikhra Catering",description:"Explore Nikah, Walima, wedding, corporate and family catering services in Bengaluru.",alternates:{canonical:"/catering/services"}};
export default function Page(){return <CateringServicePage/>;}
