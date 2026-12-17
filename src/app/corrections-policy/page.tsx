import type { Metadata } from "next";
import { OfficialPolicy } from "@/components/ui/OfficialPolicy";
import blocks from "@/content/policies/corrections-policy.json";
export const metadata: Metadata = { title: "Corrections Policy", description: "Corrections Policy | Saltsnap Media Private Limited", alternates: { canonical: "/corrections-policy/" } };
export default function Page() { return <OfficialPolicy title={"Corrections Policy"} blocks={blocks} />; }
