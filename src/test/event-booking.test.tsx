import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import EventBookingForm from "@/components/EventBookingForm";
import { getEventService } from "@/lib/event-services";
import { insertLead } from "@/lib/lead-insert";
vi.mock("@/lib/lead-insert",()=>({insertLead:vi.fn()}));
afterEach(()=>{cleanup();vi.clearAllMocks();window.history.replaceState({},"","/");});
function details(container:HTMLElement){
  fireEvent.change(screen.getByLabelText("Venue or locality (or 'need venue help')"),{target:{value:"HBR Layout"}});
  fireEvent.change(screen.getByLabelText("Preferred event date"),{target:{value:"2030-12-20"}});
  fireEvent.change(screen.getByLabelText("Expected guests"),{target:{value:"350"}});
  fireEvent.click(screen.getByLabelText("Catering"));
  fireEvent.submit(container.querySelector("form")!);
  fireEvent.change(screen.getByLabelText("Your name"),{target:{value:"Event Planner"}});
  fireEvent.change(screen.getByLabelText("Phone / WhatsApp"),{target:{value:"9876543210"}});
}
describe("event booking",()=>{
  it("carries the selected style and event requirements through a failed save and retry",async()=>{
    window.history.replaceState({},"","/events/birthdays/booking?option=First%20birthday");
    vi.mocked(insertLead).mockResolvedValueOnce({error:{message:"Unavailable"}}).mockResolvedValueOnce({error:null});
    const {container}=render(<EventBookingForm service={getEventService("birthdays")!}/>);
    await waitFor(()=>expect(screen.getByLabelText("Celebration style")).toHaveValue("First birthday"));
    details(container);
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(()=>expect(screen.getByRole("alert")).toHaveTextContent("Your details are still here"));
    expect(screen.queryByText("Your ideas are with us.")).not.toBeInTheDocument();
    fireEvent.submit(container.querySelector("form")!);
    await waitFor(()=>expect(screen.getByText("Your ideas are with us.")).toBeInTheDocument());
    const calls=vi.mocked(insertLead).mock.calls;
    expect(calls[0][0]).toMatchObject({source:"events-birthdays",projectType:"Events: Birthdays",enquiryScope:"agency"});
    expect(calls[0][0].message).toContain("Option: First birthday");
    expect(calls[0][0].message).toContain("Guests: 350");
    expect(calls[0][0].message).toContain("Arrangements: Catering");
    expect(calls[0][0].submissionId).toBe(calls[1][0].submissionId);
  });
  it("rejects past dates before advancing or submitting",()=>{
    const {container}=render(<EventBookingForm service={getEventService("weddings")!}/>);
    fireEvent.change(screen.getByLabelText("Venue or locality (or 'need venue help')"),{target:{value:"Bengaluru"}});
    fireEvent.change(screen.getByLabelText("Preferred event date"),{target:{value:"2020-01-01"}});
    fireEvent.change(screen.getByLabelText("Expected guests"),{target:{value:"100"}});
    fireEvent.submit(container.querySelector("form")!);
    expect(screen.getByRole("alert")).toHaveTextContent("valid future date");
    expect(insertLead).not.toHaveBeenCalled();
  });
});
