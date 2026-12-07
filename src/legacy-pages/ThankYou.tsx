import Link from "next/link";
import { COMPANY } from "@/lib/company";
export default function ThankYou() { return <main className="mx-auto min-h-screen max-w-2xl px-5 py-24 text-center"><h1 className="mb-4 text-3xl">Thank you for your enquiry</h1><p>Our team will contact you to discuss your travel plans. Your enquiry does not confirm a booking.</p><p className="mt-4">For assistance, call <a className="underline" href={"tel:" + COMPANY.telephone}>{COMPANY.phone}</a>.</p><Link href="/" className="mt-6 inline-block underline">Back to Home</Link></main>; }
