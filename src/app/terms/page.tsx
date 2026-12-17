import type { Metadata } from "next";
import { OfficialPolicy } from "@/components/ui/OfficialPolicy";
import blocks from "@/content/policies/terms.json";
export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms & Conditions | Saltsnap Media Private Limited", alternates: { canonical: "/terms/" } };
export default function Page() { return <OfficialPolicy title={"Terms & Conditions"} blocks={blocks} minimal />; }
