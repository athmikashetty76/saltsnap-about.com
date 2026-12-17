import type { Metadata } from "next";
import Link from "next/link";
import { OfficialPolicy } from "@/components/ui/OfficialPolicy";
import blocks from "@/content/policies/advertise.json";

export const metadata: Metadata = {
  title: "Advertising Information & Commercial Terms",
  description: "Complete Saltsnap advertising information, campaign terms and commercial policies.",
  alternates: { canonical: "/advertise/details/" },
};
export default function Page() {
  return <>
    <div className="container-site pt-6"><Link className="text-sm underline underline-offset-4" href="/advertise/">← Back to Advertise With Us</Link></div>
    <OfficialPolicy title="Advertising Information & Commercial Terms" blocks={blocks}/>
  </>;
}
