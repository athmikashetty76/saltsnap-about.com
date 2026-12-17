import type { Metadata } from "next";
import { OfficialPolicy } from "@/components/ui/OfficialPolicy";
import blocks from "@/content/policies/sponsored-content-policy.json";
export const metadata: Metadata = { title: "Sponsored Content Policy", description: "Sponsored Content Policy | Saltsnap Media Private Limited", alternates: { canonical: "/sponsored-content-policy/" } };
export default function Page() { return <OfficialPolicy title={"Sponsored Content Policy"} blocks={blocks} />; }
