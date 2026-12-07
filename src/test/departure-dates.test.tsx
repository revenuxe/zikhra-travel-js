import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import DepartureDatesNotice from "@/components/DepartureDatesNotice";
import { flightSchema } from "@/lib/travel-cms-model";

describe("departure dates to be announced", () => {
  it("keeps packages with no dates valid and defaults missing dates", () => {
    for (const dates of [[], undefined]) {
      const options = flightSchema.parse([{ id: "flight", airline: "Example airline", rate: 95000, dates }]);
      expect(options[0].dates).toEqual([]);
    }
  });
  it("still rejects invalid or duplicate published dates", () => {
    for (const dates of [["2027-02-30"], ["2027-01-15", "2027-01-15"]]) {
      expect(flightSchema.safeParse([{ id: "flight", airline: "Example airline", rate: 95000, dates }]).success).toBe(false);
    }
  });
  it("offers WhatsApp with the selected package and airline", () => {
    render(<DepartureDatesNotice packageName="Family Umrah" airline="Example airline" />);
    expect(screen.getByText("Departure dates will be updated soon.")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Contact us on WhatsApp for exact departure dates" });
    const url = new URL(link.getAttribute("href")!);
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/919886285028");
    expect(url.searchParams.get("text")).toContain("Family Umrah with Example airline");
  });
});
