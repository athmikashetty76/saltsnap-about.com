import type { Metadata } from "next";
import { services } from "@/content/services";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactAside } from "@/components/ui/ContactAside";

export const metadata: Metadata = {
  title: "Let’s Talk",
  description: "Brands, creators and venues — work with Salt Snap on content, influencer campaigns, events and more.",
  alternates: { canonical: "/collaborate/" },
};

export default async function CollaboratePage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Enquiries" title={<>Let&apos;s <span className="text-coral">Talk.</span></>} intro="Brands, creators, venues or just want to say hi? Tell us what you have in mind and we'll get back within two working days." />
      <div className="container-site grid gap-10 pb-20 lg:grid-cols-[1.5fr_1fr]">
        <EnquiryForm kind="collaborate" initialService={service === "crm" ? "Saltsnap CRM" : ""} />
        <div className="space-y-6">
          <ContactAside />
          <div className="rounded-3xl bg-sand p-7">
            <h2 className="font-display text-xl">We can help with</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {services.map((s) => (
                <li key={s.slug}>• {s.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
