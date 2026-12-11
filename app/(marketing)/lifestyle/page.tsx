import type { Metadata } from "next";
import Link from "next/link";
import TravelHeader from "@/components/TravelHeader";
import Footer from "@/components/Footer";
import "@/legacy-pages/travel-home.css";

export const metadata: Metadata = {
  title: "Zikhra Lifestyle | Coming Soon",
  description: "Zikhra — The Lifestyle Company. Launching this Rajab, blooming through Sha’ban, with bookings opening in Ramadan. A new chapter is coming soon.",
  alternates: { canonical: "/lifestyle" },
};

const milestones = [
  { month: "Rajab", title: "A new beginning", detail: "Our story unfolds. Zikhra Lifestyle launches this Rajab." },
  { month: "Sha’ban", title: "Something beautiful blooms", detail: "Discover what’s taking shape as we bloom through Sha’ban." },
  { month: "Ramadan", title: "Make it yours", detail: "Bookings open in Ramadan. Begin your next chapter with us." },
];

export default function LifestylePage() {
  return (
    <>
      <TravelHeader />
      <main className="bg-[#faf8f3] px-5 pb-20 pt-32 text-[#242820] sm:px-8 sm:pt-40">
        <section aria-labelledby="lifestyle-title" className="mx-auto max-w-5xl text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#71634b]">A new chapter from Zikhra</p>
          <div className="mx-auto my-10 max-w-2xl rounded-[2rem] border border-[#d9d2c4] bg-white px-7 py-12 sm:px-14 sm:py-16">
            <img src="/travel/zikhra-lifestyle-logo.webp" alt="Zikhra — The Lifestyle Company" width={2048} height={788} className="mx-auto h-auto w-full" />
          </div>
          <p className="mb-4 font-sans text-xs uppercase tracking-[0.28em] text-[#71634b]">Coming soon</p>
          <h1 id="lifestyle-title" className="text-5xl leading-tight sm:text-7xl">A beautiful beginning.<br /><span className="italic text-[#776746]">Launching this Rajab.</span></h1>
          <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-8 text-[#64665d]">Blooming through Sha’ban. Bookings open in Ramadan.<br />Thoughtfully unfolding, one beautiful moment at a time.</p>
          <ol className="mt-14 grid gap-5 text-left md:grid-cols-3">
            {milestones.map((milestone, index) => (
              <li key={milestone.month} className="rounded-2xl border border-[#ded8cb] bg-white/70 p-7">
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#776746]">0{index + 1} / {milestone.month}</p>
                <h2 className="mt-5 text-3xl">{milestone.title}</h2>
                <p className="mt-3 font-sans text-sm leading-7 text-[#64665d]">{milestone.detail}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact?journey=Zikhra+Lifestyle" className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full bg-[#283025] px-8 py-3 font-sans text-sm text-white transition-colors hover:bg-[#414c3b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#776746]">Enquire about Zikhra Lifestyle</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
