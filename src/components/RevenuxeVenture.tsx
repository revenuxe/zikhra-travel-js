import { ArrowUpRight } from "lucide-react";

export default function RevenuxeVenture() {
  return (
    <section aria-labelledby="revenuxe-heading" className="px-6 pb-12 sm:px-10 sm:pb-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-2xl border border-[#b89b60]/25 bg-gradient-to-br from-[#faf7ef] to-white px-6 py-7 text-center shadow-[0_8px_30px_rgba(184,155,96,0.08)] sm:flex-row sm:justify-between sm:px-8 sm:text-left">
          <div>
            <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.25em] text-[#806631]">The company behind our journey</p>
            <h2 id="revenuxe-heading" className="font-serif text-2xl text-[#171717]">A Venture of Revenuxe</h2>
          </div>
          <a href="https://www.revenuxe.com" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#b89b60]/40 bg-white px-5 py-3 font-sans text-sm text-[#171717] transition-colors hover:border-[#b89b60] hover:bg-[#f7f4ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b89b60] focus-visible:ring-offset-2">
            Visit Revenuxe <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
  );
}
