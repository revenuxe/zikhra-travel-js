import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import EssentialEnquiryForm from "@/components/EssentialEnquiryForm";
import { getEssentialService } from "@/lib/travel-essentials";
import { insertLead } from "@/lib/lead-insert";
vi.mock("@/lib/lead-insert", () => ({ insertLead: vi.fn() }));
// Form-flow tests isolate the picker; real search, keyboard and sheet behaviour
// is exercised in the browser against the branded selector.
vi.mock("@/components/EssentialSelect", () => ({ default: ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => <label>{label}<input value={value} onChange={event => onChange(event.target.value)}/></label> }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe("essential enquiry form", () => {
  it("keeps trip details editable, sends a complete visa enquiry and shows success only after saving", async () => {
    vi.mocked(insertLead).mockResolvedValue({ error: null });
    const { container } = render(<EssentialEnquiryForm service={getEssentialService("visa-assistance")!}/>);
    fireEvent.change(screen.getByLabelText("Visa destination country"), { target: { value: "Japan" } });
    fireEvent.change(screen.getByLabelText("Intended travel date"), { target: { value: "2030-12-10" } });
    fireEvent.submit(container.querySelector("form")!);
    expect(screen.getByText("How can we reach you?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit trip details" }));
    expect(screen.getByLabelText("Visa destination country")).toHaveValue("Japan");
    fireEvent.submit(container.querySelector("form")!);
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Test Traveller" } });
    fireEvent.change(screen.getByLabelText("Phone / WhatsApp number"), { target: { value: "9886285028" } });
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(screen.getByText("Your plans are with us.")).toBeInTheDocument());
    expect(insertLead).toHaveBeenCalledWith(expect.objectContaining({ name: "Test Traveller", source: "essentials-visa-assistance", enquiryScope: "agency", travel: expect.objectContaining({ destination: "Japan", projectType: "Visa assistance", travelDate: "2030-12-10" }) }));
  });

  it("preserves details and reuses the submission ID after a failed save", async () => {
    vi.mocked(insertLead).mockResolvedValueOnce({ error: { message: "Unavailable" } }).mockResolvedValueOnce({ error: null });
    const { container } = render(<EssentialEnquiryForm service={getEssentialService("flight-tickets")!}/>);
    fireEvent.click(screen.getByRole("button", { name: "One-way" }));
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "Bangalore" } });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "Dubai" } });
    fireEvent.change(screen.getByLabelText("Departure date"), { target: { value: "2030-12-10" } });
    fireEvent.submit(container.querySelector("form")!);
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Test Traveller" } });
    fireEvent.change(screen.getByLabelText("Phone / WhatsApp number"), { target: { value: "9886285028" } });
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Your details are still here"));
    expect(screen.queryByText("Your plans are with us.")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveValue("Test Traveller");
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(() => expect(screen.getByText("Your plans are with us.")).toBeInTheDocument());
    expect(vi.mocked(insertLead).mock.calls[0][0].submissionId).toBeTruthy();
    expect(vi.mocked(insertLead).mock.calls[0][0].submissionId).toBe(vi.mocked(insertLead).mock.calls[1][0].submissionId);
  });
});
