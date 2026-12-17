import type { Metadata } from "next";
import Image from "next/image";
import { hasPublicImage } from "@/lib/public-images";
import { Button } from "@/components/ui/Button";
import { PortfolioReveal } from "@/components/ui/PortfolioReveal";
import { Users, Megaphone, Video, Wallet, TrendingUp } from "lucide-react";

export const metadata: Metadata = { title: "Saltsnap CRM — Coming January 2027", description: "Capture leads, build relationships and grow business. One platform for leads, customers, creators and marketing.", alternates: { canonical: "/crm/" } };
const features = [
  { icon: Users, title: "Capture every opportunity.", text: "Bring leads from WhatsApp, Meta and other channels into one organised space. No more scattered enquiries." },
  { icon: Megaphone, title: "Build better relationships.", text: "Manage conversations, customer information, follow-ups and sales opportunities without losing track." },
  { icon: Video, title: "Discover creators who deliver.", text: "Find creators, explore performance metrics and manage influencer collaborations with greater clarity." },
  { icon: Wallet, title: "Keep your marketing organised.", text: "Manage campaigns, budgets, expenses and performance from one place." },
  { icon: TrendingUp, title: "Turn activity into action.", text: "Bring your marketing and sales operations closer together and understand what drives business growth." },
];
const enquiry = "/collaborate?service=crm";
export default function Page() {
  return <article className="container-site pt-8 pb-20">
    <header className="rounded-3xl bg-night text-white p-7 md:p-12">
      {hasPublicImage("saltsnap-crm-logo.png") ? <div className="inline-flex rounded-lg bg-white px-3 py-2"><Image src="/images/saltsnap-crm-logo.png" alt="Saltsnap CRM" width={220} height={48} className="h-auto w-[180px]" /></div> : <p className="eyebrow text-coral">SALTSNAP CRM</p>}
      <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] mt-4 max-w-4xl">Your business has leads. Let&apos;s turn them into <span className="accent">growth.</span></h1>
      <h2 className="font-display text-h3 mt-6">Less juggling. More growing.</h2>
      <p className="mt-5 max-w-2xl text-white/80 leading-relaxed">Meet Saltsnap CRM — your new home for leads, customers, marketing and business growth.</p>
      <p className="mt-3 max-w-2xl text-white/80 leading-relaxed">Capture enquiries, manage conversations, discover creators, organise campaigns and keep your business moving forward. All from one platform.</p>
      <p className="mt-6 font-semibold text-coral">COMING JANUARY 2027</p><div className="mt-4"><Button href={enquiry} variant="light">Get Early Access</Button></div>
    </header>
    {hasPublicImage("saltsnap-crm-dashboard.webp") && <PortfolioReveal className="mt-8"><figure className="overflow-hidden rounded-2xl border border-ink/10 bg-card p-2 md:p-4"><Image src="/images/saltsnap-crm-dashboard.webp" alt="Saltsnap CRM dashboard reference showing lead management, campaigns, customer information and marketing performance" width={1767} height={890} sizes="(max-width:768px) 95vw, 1200px" className="h-auto w-full rounded-xl" /><figcaption className="px-2 py-3 text-xs text-muted">Product preview — illustrative dashboard from the launch brief.</figcaption></figure></PortfolioReveal>}
    <PortfolioReveal className="mt-12"><h2 className="font-display text-h3">Marketing is changing. Your CRM should too.</h2><div className="mt-4 max-w-3xl space-y-3 text-muted"><p>A WhatsApp enquiry here. An Instagram lead there. A campaign to manage. An influencer to track. Customers waiting for follow-ups.</p><p>Sound familiar?</p><p>Your business doesn&apos;t need more disconnected tools. It needs one place where everything comes together.</p><p>That&apos;s what we&apos;re building.</p></div></PortfolioReveal>
    <section className="mt-12"><h2 className="font-display text-h3">One platform. Endless possibilities.</h2><PortfolioReveal className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(({icon:Icon,title,text})=><div key={title} className="portfolio-card rounded-2xl bg-card border border-ink/10 p-6"><Icon className="size-7 text-coral" aria-hidden="true"/><h3 className="font-display text-xl mt-4">{title}</h3><p className="mt-3 text-muted">{text}</p></div>)}</PortfolioReveal></section>
    <PortfolioReveal className="mt-12"><h2 className="font-display text-h3">Built for the ones building something.</h2><p className="mt-4 max-w-3xl text-muted">Whether you&apos;re a startup finding your first customers, a growing business managing hundreds of enquiries or an agency handling multiple brands, Saltsnap CRM is built to help you work smarter.</p><div className="mt-5 flex flex-wrap gap-3">{["Startups","Small Businesses","Growing Brands","Marketing Agencies"].map(x=><span key={x} className="rounded-full border border-ink/15 px-4 py-2">{x}</span>)}</div></PortfolioReveal>
    <PortfolioReveal className="mt-12 rounded-3xl bg-sand p-7 md:p-12"><h2 className="font-display text-h3">Mangaluru, this one&apos;s for you!</h2><p className="mt-4">Building a new business? Let&apos;s give you a head start.</p><p className="mt-3">We&apos;re bringing a special launch offer to Mangaluru.</p><p className="font-display text-h3 text-coral mt-5">Get 3 MONTHS OF FREE SALTSNAP CRM</p><p className="mt-4 max-w-2xl">For eligible startups and new businesses looking to organise their leads, customers and marketing operations.</p><p className="mt-3">No CRM subscription cost for the first three months. Just the tools to get started.</p><div className="mt-6"><Button href={enquiry}>Claim Your Early Access</Button></div><p className="mt-4 text-sm text-muted">Eligibility and programme terms apply. Third-party service charges may apply.</p></PortfolioReveal>
    <PortfolioReveal className="mt-12"><h2 className="font-display text-h3">The countdown to smarter business starts now.</h2><p className="mt-4">Something exciting is taking shape.</p><p className="mt-3">We&apos;re putting the finishing touches on Saltsnap CRM, and we can&apos;t wait to show you what&apos;s coming.</p><p className="mt-3">Be among the first to experience it.</p><p className="mt-5 font-semibold text-coral">LAUNCHING JANUARY 2027</p><div className="mt-5"><Button href={enquiry}>Join the Waitlist</Button></div><div className="mt-12 border-t border-ink/10 pt-6"><p className="eyebrow">SALTSNAP CRM</p><h2 className="font-display text-2xl mt-3">Capture Leads. Build Relationships. Grow Business.</h2><p className="mt-3 text-muted">One platform. A better way to grow.</p></div></PortfolioReveal>
  </article>;
}
