import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CateringBookingForm from "@/components/CateringBookingForm";
import { getCateringService } from "@/lib/catering-services";
import { insertLead } from "@/lib/lead-insert";
vi.mock("@/lib/lead-insert", () => ({ insertLead: vi.fn() }));
afterEach(() => { cleanup(); vi.clearAllMocks(); window.history.replaceState({}, "", "/"); });

describe("catering booking", () => {
  it("preserves menu, dietary and service requirements after a failed save and retries with the same ID", async () => {
    window.history.replaceState({}, "", "/catering/nikah/booking?option=Nikah%20biryani%20feast");
    vi.mocked(insertLead).mockResolvedValueOnce({ error: { message: "Unavailable" } }).mockResolvedValueOnce({ error: null });
    const { container } = render(<CateringBookingForm service={getCateringService("nikah")!}/>);
    await waitFor(() => expect(screen.getByLabelText("Menu starting point")).toHaveValue("Nikah biryani feast"));
    fireEvent.change(screen.getByLabelText("Catering venue or locality"), { target: { value: "HBR Layout" } });
    fireEvent.change(screen.getByLabelText("Preferred catering date"), { target: { value: "2030-12-20" } });
    fireEvent.change(screen.getByLabelText("Expected guests"), { target: { value: "350" } });
    fireEvent.change(screen.getByLabelText("Food preference"), { target: { value: "Both vegetarian & non-vegetarian" } });
    fireEvent.change(screen.getByLabelText("Serving style"), { target: { value: "Buffet" } });
    fireEvent.change(screen.getByLabelText("Dietary needs or allergies (optional)"), { target: { value: "Please discuss nut allergies" } });
    fireEvent.click(screen.getByLabelText("Serving staff"));
    fireEvent.submit(container.querySelector("form")!);
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Catering Customer" } });
    fireEvent.change(screen.getByLabelText("Phone / WhatsApp"), { target: { value: "9876543210" } });
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Your details are still here"));
    expect(screen.queryByText("Your menu enquiry is with us.")).not.toBeInTheDocument();
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(screen.getByText("Your menu enquiry is with us.")).toBeInTheDocument());
    const calls = vi.mocked(insertLead).mock.calls;
    expect(calls[0][0]).toMatchObject({ source: "catering-nikah", projectType: "Catering: Nikah", enquiryScope: "agency" });
    for (const text of ["Nikah biryani feast", "Guests: 350", "Both vegetarian & non-vegetarian", "Serving style: Buffet", "Please discuss nut allergies", "Serving staff"]) expect(calls[0][0].message).toContain(text);
    expect(calls[0][0].submissionId).toBe(calls[1][0].submissionId);
  });

  it("keeps the homepage guest estimate and rejects invalid dates before saving", async () => {
    window.history.replaceState({}, "", "/catering/walima/booking?guestEstimate=100-250%20guests&venue=Bengaluru");
    const { container } = render(<CateringBookingForm service={getCateringService("walima")!}/>);
    await waitFor(() => expect(screen.getByText(/Your guest estimate: 100-250 guests/)).toBeInTheDocument());
    expect(screen.getByLabelText("Catering venue or locality")).toHaveValue("Bengaluru");
    fireEvent.change(screen.getByLabelText("Preferred catering date"), { target: { value: "2020-01-01" } });
    fireEvent.change(screen.getByLabelText("Expected guests"), { target: { value: "100" } });
    fireEvent.submit(container.querySelector("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent("valid date today or later");
    expect(insertLead).not.toHaveBeenCalled();
  });
});
