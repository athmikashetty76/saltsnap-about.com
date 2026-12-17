import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Saltsnap handles information submitted through its company website and enquiry forms.", alternates: { canonical: "/privacy/" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="13 December 2026">
      <section>
        <h2>What we collect</h2>
        <p>When you use our contact or collaboration forms we collect the details you choose to share: your name, email, phone number, company, message and, for collaborations, your selected service and budget.</p>
      </section>
      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry and discuss potential collaborations.</li>
          <li>To keep a record of business conversations.</li>
        </ul>
        <p>Form submissions are sent to our configured business mailbox using an email delivery provider. We use enquiry information to respond and manage business communications.</p>
      </section>
      <section>
        <h2>Embedded content</h2>
        <p>Videos and other media may be embedded from Instagram, YouTube or Google Drive. These providers may process information under their own privacy policies when their content loads. The site also stores your theme preference locally in your browser.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You may request access, correction or deletion of your personal information through our contact page, subject to applicable law. We aim to retain enquiry information only for legitimate business and legal needs.</p>
      </section>
    </LegalPage>
  );
}
