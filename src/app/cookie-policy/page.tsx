import type { Metadata } from "next";
import { CookieContent } from "@/components/PrivacyContent";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy", description: "Information about cookies, local storage, advertising technologies and privacy choices on Saltsnap websites.", alternates: { canonical: "/cookie-policy/" } };
export default function Page() { return <LegalPage title="Cookie Policy" updated="19 December 2026"><CookieContent privacyPath="/privacy/" publication={false}/></LegalPage>; }
