import type { Metadata } from "next";
import { OfficialPolicy } from "@/components/ui/OfficialPolicy";
import blocks from "@/content/policies/editorial-policy.json";
export const metadata: Metadata = { title: "Editorial Policy", description: "Editorial Policy | Saltsnap Media Private Limited", alternates: { canonical: "/editorial-policy/" } };
export default function Page() { return <OfficialPolicy title={"Editorial Policy"} blocks={blocks} />; }
