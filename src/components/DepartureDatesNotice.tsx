import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function DepartureDatesNotice({ packageName, airline }: { packageName?: string; airline?: string }) {
  const message = "Assalamu alaikum, please share the exact departure dates for " + (packageName || "this travel package") + (airline ? " with " + airline : "") + ".";
  return <div className="mt-2 rounded-xl border border-[#1f7a5a]/20 bg-[#1f7a5a]/5 p-3 text-sm">
    <p>Departure dates will be updated soon.</p>
    <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-medium text-[#1f7a5a] underline underline-offset-2">Contact us on WhatsApp for exact departure dates</a>
  </div>;
}
