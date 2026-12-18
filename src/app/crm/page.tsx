import type { Metadata } from "next";
import Image from "next/image";
import { hasPublicImage } from "@/lib/public-images";
import { Button } from "@/components/ui/Button";
import { PortfolioReveal } from "@/components/ui/PortfolioReveal";

export const metadata: Metadata = {
  title: "Saltsnap CRM — Coming January 2027",
  description: "Capture leads, build relationships and grow business. One platform for leads, customers, creators and marketing.",
  alternates: { canonical: "/crm/" },
};

const enquiry = "/collaborate?service=crm";
const features = [
  { title: "Capture every opportunity.", text: "Bring leads from WhatsApp, Meta and other channels into one organised space. No more scattered enquiries." },
  { title: "Discover creators who deliver.", text: "Find creators, explore performance metrics and manage influencer collaborations with greater clarity." },
  { title: "Keep your marketing organised.", text: "Manage campaigns, budgets, expenses and performance from one place." },
  { title: "Turn activity into action.", text: "Bring your marketing and sales operations closer together and understand what drives business growth." },
];
const audiences = [
  { title: "Startups", text: "Find your first customers." },
  { title: "Small businesses", text: "Stay on top of every enquiry." },
  { title: "Growing brands", text: "Keep your marketing and sales connected." },
  { title: "Marketing agencies", text: "Organise multiple brands and campaigns." },
];
const channels = ["Leads", "Customers", "Creators", "Campaigns"];

export default function Page() {
  return (
    <article>
      <div className="container-site">
        {/* An open, editorial hero with the existing brand asset as its only image. */}
        <header className="grid items-center gap-8 border-b border-ink/10 py-8 md:py-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow">Saltsnap CRM · Coming January 2027</p>
            <h1 className="font-display mt-4 max-w-xl text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.05] text-balance">
              Your business has leads. Let&apos;s turn them into <span className="accent-serif">growth.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-ink md:text-lg">
              Less juggling. More growing.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">Meet Saltsnap CRM — your new home for leads, customers, marketing and business growth.</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Capture enquiries, manage conversations, discover creators, organise campaigns and keep your business moving forward. All from one platform.
            </p>
            <div className="mt-6"><Button href={enquiry}>Get Early Access</Button></div>
          </div>

          <div className="relative isolate mx-auto grid aspect-[1.08] w-full max-w-[400px] place-items-center lg:max-w-[440px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[1%] inset-y-[23%] -rotate-[25deg] rounded-[50%] border border-ink/15" />
            <div aria-hidden="true" className="pointer-events-none absolute right-[7%] top-[31%] size-2 rounded-full bg-ink/50" />
            <div className="relative grid aspect-square w-[68%] max-w-[280px] place-items-center rounded-full bg-white p-1 shadow-[0_24px_36px_-24px_rgba(0,0,0,.48)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:-translate-y-1">
              {hasPublicImage("saltsnap-crm-badge.webp") ? (
                <Image src="/images/saltsnap-crm-badge.webp" alt="Saltsnap CRM" width={719} height={718} priority sizes="(max-width: 640px) 62vw, 280px" className="h-auto w-full rounded-full" />
              ) : hasPublicImage("saltsnap-crm-logo.png") ? (
                <Image src="/images/saltsnap-crm-logo.png" alt="Saltsnap CRM" width={220} height={48} priority className="h-auto w-[82%]" />
              ) : (
                <span className="font-display px-4 text-center text-2xl text-night">Saltsnap CRM</span>
              )}
            </div>
          </div>
        </header>

        <section aria-labelledby="crm-ecosystem" className="border-b border-ink/10 py-10 md:py-14">
          <PortfolioReveal>
            <div className="grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <h2 id="crm-ecosystem" className="font-display max-w-xl text-h2">
                Marketing is changing. Your CRM should too.
              </h2>
              <p className="max-w-xl leading-relaxed text-muted">
                A WhatsApp enquiry here. An Instagram lead there. A campaign to manage. An influencer to track. Customers waiting for follow-ups. Sound familiar? Your business doesn&apos;t need more disconnected tools. It needs one place where everything comes together. That&apos;s what we&apos;re building.
              </p>
            </div>
            <div className="relative mt-8 sm:mt-10 md:px-4">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-[8%] inset-y-0 hidden sm:grid grid-cols-2">
                <div className="rounded-full border border-ink/15" />
                <div className="rounded-full border border-ink/15" />
              </div>
              <ul aria-label="Four connected areas of Saltsnap CRM" className="relative grid grid-cols-2 items-center gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-0 sm:py-7">
                {channels.map((title) => (
                  <li key={title} className="relative flex justify-center border-b border-ink/10 py-4 text-center sm:border-b-0">
                    <span className="font-display bg-paper px-2 text-xl leading-tight sm:px-3 md:text-2xl">{title}</span>
                  </li>
                ))}
              </ul>
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/30 bg-paper sm:block" />
            </div>
          </PortfolioReveal>
        </section>

        <section aria-labelledby="crm-features" className="border-b border-ink/10 py-10 md:py-14">
          <PortfolioReveal>
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.7fr] lg:gap-14">
              <div>
                <h2 id="crm-features" className="font-display max-w-lg text-h2">
                  One platform. Endless possibilities.
                </h2>
                <p className="mt-4 max-w-lg leading-relaxed text-muted">
                  <strong className="text-ink">Build better relationships.</strong> Manage conversations, customer information, follow-ups and sales opportunities without losing track.
                </p>
              </div>
              {/* A single neutral sculptural motif: two intersecting loops representing relationships. */}
              <div aria-hidden="true" className="relative isolate mx-auto hidden h-[170px] w-full max-w-[250px] sm:block lg:h-[195px]">
                <div className="absolute left-[15%] top-[36%] h-[47%] w-[59%] -rotate-[18deg] rounded-[50%] border-[clamp(14px,2.8vw,28px)] border-sand shadow-[inset_3px_5px_10px_rgba(0,0,0,.15),0_12px_22px_-16px_rgba(0,0,0,.45)]" />
                <div className="absolute right-[7%] top-[10%] h-[72%] w-[55%] rotate-[32deg] rounded-[50%] border-[clamp(14px,2.8vw,28px)] border-sand shadow-[inset_3px_5px_10px_rgba(0,0,0,.15),0_12px_22px_-16px_rgba(0,0,0,.45)]" />
              </div>
            </div>
            <dl className="mt-8 border-t border-ink/10 md:mt-10">
              {features.map(({ title, text }) => (
                <div key={title} className="grid gap-3 border-b border-ink/10 py-5 last:border-b-0 sm:grid-cols-[0.95fr_1.05fr] sm:items-center sm:gap-7 md:py-6">
                  <dt className="font-display text-xl leading-tight md:text-2xl">{title}</dt>
                  <dd className="max-w-xl leading-relaxed text-muted sm:border-l sm:border-ink/10 sm:pl-7">{text}</dd>
                </div>
              ))}
            </dl>
          </PortfolioReveal>
        </section>

        <section aria-labelledby="crm-audiences" className="border-b border-ink/10 py-10 md:py-14">
          <PortfolioReveal>
            <h2 id="crm-audiences" className="font-display text-h2">
              Built for the ones <em>building something.</em>
            </h2>
            <p className="mt-4 max-w-3xl text-muted">
              Whether you&apos;re a startup finding your first customers, a growing business managing hundreds of enquiries or an agency handling multiple brands, Saltsnap CRM is built to help you work smarter.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
              {audiences.map(({ title, text }, i) => (
                <div key={title} className={"min-w-0 pr-4 sm:pr-6 lg:pr-8 " + (i % 2 ? "border-l border-ink/10 pl-4 sm:pl-6 lg:pl-8" : i === 2 ? "lg:border-l lg:border-ink/10 lg:pl-8" : "")}>
                  <h3 className="font-display text-xl leading-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </PortfolioReveal>
        </section>

        <section aria-labelledby="crm-offer" className="py-10 md:py-14">
          <PortfolioReveal className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p className="eyebrow">Mangaluru launch special</p>
              <div className="mt-4 flex items-center gap-3 sm:gap-5" role="img" aria-label="3 months free">
                <span aria-hidden="true" className="font-display text-[clamp(5.5rem,11vw,9rem)] leading-[0.9]">3</span>
                <span aria-hidden="true" className="font-display text-h2 italic leading-tight">Months<br />FREE</span>
              </div>
            </div>
            <div className="border-t border-ink/10 pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h2 id="crm-offer" className="font-display max-w-xl text-h2">Mangaluru, this one&apos;s for you!</h2>
              <p className="mt-4">Building a new business? Let&apos;s give you a head start.</p>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">
                We&apos;re bringing a special launch offer to Mangaluru. For eligible startups and new businesses looking to organise their leads, customers and marketing operations. No CRM subscription cost for the first three months. Just the tools to get started.
              </p>
              <div className="mt-6"><Button href={enquiry}>Claim Your Early Access</Button></div>
              <p className="mt-4 text-xs leading-relaxed text-muted">Eligibility and programme terms apply. Third-party service charges may apply.</p>
            </div>
          </PortfolioReveal>
        </section>
      </div>

      <section aria-labelledby="crm-launch" className="container-site pb-12 md:pb-16">
        <PortfolioReveal className="rounded-3xl bg-sand/60 px-5 py-10 text-center sm:px-8 md:py-14">
          <p className="eyebrow">Coming January 2027</p>
          <h2 id="crm-launch" className="font-display mt-4 text-h2">The countdown to smarter business starts now.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            Something exciting is taking shape. We&apos;re putting the finishing touches on Saltsnap CRM. Be among the first to experience it.
          </p>
          <p className="mt-4 font-medium text-ink">Capture Leads. Build Relationships. Grow Business.</p>
          <p className="mt-2 text-muted">One platform. A better way to grow.</p>
          <div className="mt-6"><Button href={enquiry}>Join the Waitlist</Button></div>
        </PortfolioReveal>
      </section>
    </article>
  );
}
