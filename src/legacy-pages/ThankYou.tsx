import Link from "next/link";
import OfflineNotice from "@/components/OfflineNotice";
export default function ThankYou() { return <main className="min-h-screen bg-background px-5 py-24"><OfflineNotice /><div className="mt-6 text-center"><Link href="/" className="underline">Back to Home</Link></div></main>; }
