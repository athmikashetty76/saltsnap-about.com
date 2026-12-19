import type { Metadata } from "next";
import { PrivacyContent } from "@/components/PrivacyContent";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Saltsnap collects, uses and protects personal information across its websites.", alternates: { canonical: "/privacy/" } };
export default function Page() { return <LegalPage title="Privacy Policy" updated="19 December 2026"><PrivacyContent publication={false}/></LegalPage>; }
