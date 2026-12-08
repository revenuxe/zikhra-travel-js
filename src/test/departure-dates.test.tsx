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


describe("departure seat counts", () => {
  const flight = { id: "flight", airline: "Saudia", rate: 125000, dates: ["2027-01-15"] };
  it("preserves optional counts including sold-out departures", () => {
    for (const seats of [0, 1, 25]) {
      expect(flightSchema.parse([{ ...flight, seatsByDate: { "2027-01-15": seats } }])[0].seatsByDate).toEqual({ "2027-01-15": seats });
    }
    expect(flightSchema.parse([flight])[0].seatsByDate).toBeUndefined();
  });
  it("rejects invalid counts and counts for missing departures", () => {
    for (const seats of [-1, 1.5, 1000000]) {
      expect(flightSchema.safeParse([{ ...flight, seatsByDate: { "2027-01-15": seats } }]).success).toBe(false);
    }
    expect(flightSchema.safeParse([{ ...flight, seatsByDate: { "2027-02-01": 10 } }]).success).toBe(false);
  });
});
