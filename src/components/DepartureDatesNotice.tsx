import { getWhatsAppUrl } from "@/lib/whatsapp";
import whatsappIcon from "@/assets/whatsapp.svg";

export default function DepartureDatesNotice({ packageName, airline }: { packageName?: string; airline?: string }) {
  const message = "Assalamu alaikum, please share the exact departure dates for " + (packageName || "this travel package") + (airline ? " with " + airline : "") + ".";
  return <div className="mt-2 rounded-xl border border-[#1f7a5a]/20 bg-[#1f7a5a]/5 p-3 text-sm">
    <p>Departure dates will be updated soon.</p>
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp for exact departure dates"
      className="mt-3 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#1f7a5a] px-4 py-3 text-center text-sm font-medium leading-5 text-white shadow-sm transition-colors hover:bg-[#176448] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f7a5a] focus-visible:ring-offset-2"
    >
      <img src={whatsappIcon.src} alt="" aria-hidden="true" width={20} height={20} className="h-5 w-5 shrink-0 brightness-0 invert" />
      <span>WhatsApp for departure dates</span>
    </a>
  </div>;
}
