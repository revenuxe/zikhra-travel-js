import { COMPANY } from "@/lib/company";
export function getWhatsAppUrl(message = "Assalamu alaikum, I would like to enquire about travel packages with Zikhra."): string {
 return "https://wa.me/" + COMPANY.whatsapp + "?text=" + encodeURIComponent(message);
}
