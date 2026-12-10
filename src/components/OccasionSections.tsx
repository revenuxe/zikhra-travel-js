import type { ReactNode } from "react";
import { BriefcaseBusiness, Flower2, Heart, PartyPopper, Users, UtensilsCrossed } from "lucide-react";

const sections = {
  events: [
    { id: "weddings", title: "Wedding festivities", intro: "From the first ceremony to the big day. Bring every celebration together.", icon: Flower2, slugs: ["weddings", "haldi", "mehendi-sangeet", "engagements"] },
    { id: "milestones", title: "Birthdays & anniversaries", intro: "Another year. Another chapter. Make your milestone feel personal.", icon: Heart, slugs: ["birthdays", "anniversaries"] },
    { id: "business", title: "Corporate & brand events", intro: "Bring your people together and give your next business moment a setting to match.", icon: BriefcaseBusiness, slugs: ["corporate-events", "product-launches"] },
    { id: "together", title: "Family & private celebrations", intro: "New beginnings, familiar faces and the simple joy of being together.", icon: PartyPopper, slugs: ["baby-showers", "housewarmings", "family-gatherings", "private-parties"] },
  ],
  catering: [
    { id: "weddings", title: "Wedding & reception feasts", intro: "Nikah, Walima and the celebrations around them. A thoughtful menu for every shared moment.", icon: UtensilsCrossed, slugs: ["nikah", "walima", "weddings", "engagements"] },
    { id: "business", title: "Catering for your working day", intro: "From team lunches to conference breaks. Good food, served around your schedule.", icon: BriefcaseBusiness, slugs: ["corporate-lunches", "conferences"] },
    { id: "milestones", title: "Parties & sweet milestones", intro: "Favourite flavours and a little something special for the moments you love to celebrate.", icon: Heart, slugs: ["birthday-parties", "anniversaries", "baby-showers", "private-parties"] },
    { id: "together", title: "Family & festive tables", intro: "A warm welcome, a familiar favourite and room for everyone at the table.", icon: Users, slugs: ["housewarmings", "family-gatherings", "iftar-gatherings", "festive-gatherings"] },
  ],
};

export default function OccasionSections<T extends { slug: string }>({ kind, items, renderCard }: {
  kind: keyof typeof sections;
  items: T[];
  renderCard: (item: T) => ReactNode;
}) {
  return <div className="occasion-sections">
    {sections[kind].map((section, index) => {
      const members = section.slugs.flatMap(slug => items.filter(item => item.slug === slug));
      if (!members.length) return null;
      const headingId = `${kind}-section-${section.id}`;
      return <section key={section.id} className="occasion-section" aria-labelledby={headingId}>
        <div className="occasion-section-heading">
          <span className="occasion-section-icon" aria-hidden="true"><section.icon size={24} strokeWidth={1.4}/></span>
          <div className="occasion-section-copy">
            <p className="occasion-section-kicker">{String(index + 1).padStart(2, "0")} / {kind === "catering" ? "MADE FOR SHARING" : "MOMENTS THAT MATTER"}</p>
            <h3 id={headingId}>{section.title}</h3>
            <p>{section.intro}</p>
          </div>
          <span className="occasion-section-count">{members.length} {members.length === 1 ? "occasion" : "occasions"}</span>
        </div>
        <div className="th-grid">{members.map(renderCard)}</div>
      </section>;
    })}
  </div>;
}
