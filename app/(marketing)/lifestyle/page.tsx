import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Moon, Sparkles, Flower2 } from "lucide-react";
import TravelHeader from "@/components/TravelHeader";
import Footer from "@/components/Footer";
import "@/legacy-pages/travel-home.css";
import "./lifestyle.css";

export const metadata: Metadata = {
  title: "Zikhra Lifestyle | Coming Soon",
  description: "Zikhra — The Lifestyle Company. Launching this Rajab, blooming through Sha’ban, with bookings opening in Ramadan. A new chapter is coming soon.",
  alternates: { canonical: "/lifestyle" },
};

const milestones = [
  { month: "Rajab", title: "A new beginning.", detail: "Our story unfolds. Zikhra Lifestyle launches this Rajab.", icon: Sparkles, label: "The unveiling" },
  { month: "Sha’ban", title: "Watch it bloom.", detail: "Something beautiful takes shape. Discover more as we bloom through Sha’ban.", icon: Flower2, label: "The discovery" },
  { month: "Ramadan", title: "Make it yours.", detail: "Bookings open in Ramadan. Begin your next chapter with Zikhra Lifestyle.", icon: Moon, label: "The next chapter" },
];

export default function LifestylePage() {
  return (
    <div className="travel-home lifestyle-home">
      <TravelHeader />
      <main>
        <section className="th-hero lifestyle-hero" aria-labelledby="lifestyle-title">
          <img src="/travel/december-escape-1280.webp" alt="Golden sunlight over a peaceful tropical coast" fetchPriority="high" />
          <div className="th-hero-shade" />
          <div className="th-hero-copy">
            <span className="th-eyebrow lifestyle-coming"><span aria-hidden="true" /> ZIKHRA LIFESTYLE · COMING SOON</span>
            <h1 id="lifestyle-title">A new chapter.<br />A beautiful way of <em>living.</em></h1>
            <p>Launching this Rajab. Blooming through Sha’ban.<br />Bookings open in Ramadan.</p>
            <a href="#the-unveiling">Discover what’s coming <ArrowDown size={17} /></a>
          </div>
          <span className="th-hero-caption"><Sparkles size={16} /> Something beautiful is on its way.</span>
        </section>

        <section id="the-unveiling" className="th-planner lifestyle-brand" aria-label="Introducing Zikhra Lifestyle">
          <div className="lifestyle-brand-top"><span className="th-kicker">INTRODUCING</span><span className="lifestyle-status">Coming soon</span></div>
          <img src="/travel/zikhra-lifestyle-logo.webp" alt="Zikhra — The Lifestyle Company" width={2032} height={788} className="lifestyle-logo" />
          <div className="lifestyle-brand-bottom"><span>A new expression of Zikhra.</span><span>Thoughtfully unfolding. Beautifully yours.</span></div>
        </section>

        <section className="th-container lifestyle-launch" aria-labelledby="launch-title">
          <div className="th-section-heading">
            <div><span className="th-kicker">GOOD THINGS TAKE SHAPE</span><h2 id="launch-title">Three months.<br /><em>One beautiful beginning.</em></h2></div>
            <p>From the first reveal to a chapter of your own.<br />Here’s how our story unfolds.</p>
          </div>
          <ol className="lifestyle-milestones">
            {milestones.map((milestone, index) => (
              <li key={milestone.month}>
                <div className="lifestyle-milestone-top"><milestone.icon size={25} strokeWidth={1.3} /><span>0{index + 1}</span></div>
                <span className="lifestyle-month">{milestone.month}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.detail}</p>
                <div className="lifestyle-stage"><span>{milestone.label}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="th-container lifestyle-invitation" aria-labelledby="invitation-title">
          <div><span className="th-kicker">THE NEXT CHAPTER STARTS WITH YOU</span><h2 id="invitation-title">A little anticipation.<br /><em>Something worth waiting for.</em></h2><p>We’re preparing something special. Get in touch to enquire about Zikhra Lifestyle and our upcoming launch.</p></div>
          <Link href="/contact?journey=Zikhra+Lifestyle" className="th-dark-button">Enquire about Lifestyle <ArrowUpRight size={18} /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
