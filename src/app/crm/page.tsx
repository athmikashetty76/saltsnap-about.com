import type { Metadata } from "next";
import Image from "next/image";
import { hasPublicImage } from "@/lib/public-images";
import { Button } from "@/components/ui/Button";
import { PortfolioReveal } from "@/components/ui/PortfolioReveal";
import { Users, Megaphone, Video, Wallet, TrendingUp, ArrowUpRight, Rocket, Store, Building2, Layers, MessageCircle, CalendarDays, MapPin } from "lucide-react";

export const metadata: Metadata = { title: "Saltsnap CRM — Coming January 2027", description: "Capture leads, build relationships and grow business. One platform for leads, customers, creators and marketing.", alternates: { canonical: "/crm/" } };
const features = [
  { icon: Users, title: "Capture every opportunity.", text: "Bring leads from WhatsApp, Meta and other channels into one organised space. No more scattered enquiries." },
  { icon: Megaphone, title: "Build better relationships.", text: "Manage conversations, customer information, follow-ups and sales opportunities without losing track." },
  { icon: Video, title: "Discover creators who deliver.", text: "Find creators, explore performance metrics and manage influencer collaborations with greater clarity." },
  { icon: Wallet, title: "Keep your marketing organised.", text: "Manage campaigns, budgets, expenses and performance from one place." },
  { icon: TrendingUp, title: "Turn activity into action.", text: "Bring your marketing and sales operations closer together and understand what drives business growth." },
];
const enquiry = "/collaborate?service=crm";
const audiences = [
  { icon: Rocket, title: "Startups", text: "Find your first customers." },
  { icon: Store, title: "Small businesses", text: "Stay on top of every enquiry." },
  { icon: Building2, title: "Growing brands", text: "Keep your marketing and sales connected." },
  { icon: Layers, title: "Marketing agencies", text: "Organise multiple brands and campaigns." },
];
const channels = [
  { icon: MessageCircle, title: "Leads" },
  { icon: Users, title: "Customers" },
  { icon: Video, title: "Creators" },
  { icon: Megaphone, title: "Campaigns" },
];

export default function Page() {
  return <article className="container-site pb-16 pt-8 md:pb-24">
    <header className="relative isolate grid items-center overflow-hidden rounded-[2rem] border border-ink/10 bg-sand/60 px-6 py-10 md:px-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 -z-10 size-[420px] rounded-full border border-ink/10" />
      <div>
        <p className="eyebrow flex flex-wrap items-center gap-2"><span className="size-2 rounded-full bg-ink" /> Saltsnap CRM · Coming January 2027</p>
        <h1 className="font-display mt-6 text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.05]">Your business has leads. Let&apos;s turn them into <span className="accent-serif">growth.</span></h1>
        <h2 className="font-display mt-6 text-h3">Less juggling. More growing.</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">Meet Saltsnap CRM — your new home for leads, customers, marketing and business growth.</p>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Capture enquiries, manage conversations, discover creators, organise campaigns and keep your business moving forward. All from one platform.</p>
        <div className="mt-7"><Button href={enquiry}>Get Early Access</Button></div>
      </div>
      <div className="relative mx-auto mt-8 grid aspect-square w-full max-w-[440px] place-items-center lg:mt-0">
        <div aria-hidden="true" className="absolute inset-[4%] rotate-[-24deg] rounded-[50%] border border-ink/15" />
        <div aria-hidden="true" className="absolute inset-x-0 inset-y-[19%] rotate-[-28deg] rounded-[50%] border border-ink/20" />
        <div aria-hidden="true" className="absolute inset-x-[17%] inset-y-0 rotate-[35deg] rounded-[50%] border border-dashed border-ink/20" />
        <div aria-hidden="true" className="absolute left-[12%] top-[24%] size-3 rounded-full bg-ink/60" />
        <div aria-hidden="true" className="absolute bottom-[19%] right-[10%] size-4 rounded-full border border-ink/30 bg-paper" />
        <div className="relative grid aspect-square w-[67%] place-items-center rounded-full bg-white p-1 shadow-[0_24px_45px_-15px_rgba(0,0,0,.30)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-2">
          {hasPublicImage("saltsnap-crm-badge.webp") ? <Image src="/images/saltsnap-crm-badge.webp" alt="Saltsnap CRM" width={719} height={718} className="h-auto w-full rounded-full" /> : hasPublicImage("saltsnap-crm-logo.png") ? <Image src="/images/saltsnap-crm-logo.png" alt="Saltsnap CRM" width={220} height={48} className="h-auto w-[82%]" /> : <span className="font-display text-2xl text-night">Saltsnap CRM</span>}
        </div>
        <span className="absolute bottom-0 rounded-full border border-ink/10 bg-card px-4 py-2 text-center text-[10px] font-medium tracking-wide">ONE PLATFORM. A BETTER WAY TO GROW.</span>
      </div>
    </header>

    <PortfolioReveal className="mt-14 grid items-center gap-8 border-b border-ink/10 pb-14 lg:mt-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="eyebrow">01 / The everyday challenge</p>
        <h2 className="font-display mt-4 text-h2 leading-tight">Marketing is changing.<br/>Your CRM should too.</h2>
        <p className="mt-5 leading-relaxed text-muted">A WhatsApp enquiry here. An Instagram lead there. A campaign to manage. An influencer to track. Customers waiting for follow-ups.</p>
        <p className="hand mt-4 text-3xl">Sound familiar?</p>
        <p className="mt-4 leading-relaxed text-muted">Your business doesn&apos;t need more disconnected tools. It needs one place where everything comes together. That&apos;s what we&apos;re building.</p>
      </div>
      <div className="relative isolate rounded-3xl bg-card p-5 sm:p-9">
        <div aria-hidden="true" className="absolute inset-x-1/4 inset-y-1/4 -z-10 rounded-full border border-dashed border-ink/20" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {channels.slice(0,2).map(({icon:Icon,title})=><div key={title} className="flex flex-col items-center gap-2 rounded-2xl border border-ink/10 bg-paper p-4 text-center"><Icon className="size-6" aria-hidden="true"/><span className="text-sm font-medium">{title}</span></div>)}
          <div className="col-span-2 mx-auto flex w-full max-w-[240px] items-center justify-center gap-2 rounded-full border border-ink/15 bg-sand px-4 py-4 text-center font-semibold"><span className="size-2 rounded-full bg-coral"/> Saltsnap CRM</div>
          {channels.slice(2).map(({icon:Icon,title})=><div key={title} className="flex flex-col items-center gap-2 rounded-2xl border border-ink/10 bg-paper p-4 text-center"><Icon className="size-6" aria-hidden="true"/><span className="text-sm font-medium">{title}</span></div>)}
        </div>
        <p className="mt-5 text-center text-xs text-muted">Four connected areas. One organised workspace.</p>
      </div>
    </PortfolioReveal>

    <section className="mt-14 md:mt-20" aria-labelledby="crm-features">
      <p className="eyebrow">02 / What you can do</p>
      <h2 id="crm-features" className="font-display mt-4 text-h2 leading-tight">One platform. Endless possibilities.</h2>
      <PortfolioReveal className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {features.map(({icon:Icon,title,text},i)=><div key={title} className={`portfolio-card relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-ink/10 p-6 md:p-8 ${i<2?"lg:col-span-3":"lg:col-span-2"} ${i===0?"bg-sand":i===4?"bg-sand/60":"bg-card"} ${i===4?"md:col-span-2 lg:col-span-2":""}`}>
          <div className="flex items-start justify-between"><span className="grid size-12 place-items-center rounded-2xl border border-ink/10 bg-paper"><Icon className="size-6" aria-hidden="true"/></span><span aria-hidden="true" className="font-display text-3xl text-muted/60">0{i+1}</span></div>
          <div className="mt-8"><h3 className="font-display text-2xl leading-tight">{title}</h3><p className="mt-3 leading-relaxed text-muted">{text}</p></div>
        </div>)}
      </PortfolioReveal>
    </section>

    <PortfolioReveal className="mt-14 md:mt-20">
      <p className="eyebrow">03 / Made for you</p>
      <h2 className="font-display mt-4 text-h2 leading-tight">Built for the ones building something.</h2>
      <p className="mt-4 max-w-3xl text-muted">Whether you&apos;re finding your first customers or managing multiple brands, Saltsnap CRM is built to help you work smarter.</p>
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map(({icon:Icon,title,text},i)=><div key={title} className={`rounded-2xl border border-ink/10 p-5 ${i%2===0?"bg-sand":"bg-card"}`}><div className="flex items-center justify-between"><Icon className="size-7" aria-hidden="true"/><ArrowUpRight className="size-4 text-muted" aria-hidden="true"/></div><h3 className="font-display mt-6 text-xl leading-tight">{title}</h3><p className="mt-2 text-sm text-muted">{text}</p></div>)}
      </div>
    </PortfolioReveal>

    <PortfolioReveal className="mt-14 overflow-hidden rounded-[2rem] border border-ink/10 bg-sand md:mt-20">
      <div className="grid items-center lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative isolate flex flex-col items-center justify-center overflow-hidden border-b border-dashed border-ink/20 px-6 py-10 text-center lg:border-b-0 lg:border-r lg:py-14">
          <div aria-hidden="true" className="absolute -z-10 size-72 rounded-full border border-ink/10" />
          <span className="eyebrow">Special launch offer</span>
          <span className="font-display mt-3 text-[clamp(5rem,13vw,10rem)] leading-none">3</span>
          <span className="font-display text-3xl">Months</span>
          <span className="font-display mt-1 text-5xl italic text-coral">FREE</span>
          <span className="mt-4 text-xs font-medium tracking-widest">SALTSNAP CRM</span>
        </div>
        <div className="p-7 md:p-12">
          <p className="flex items-center gap-2 text-sm font-medium"><MapPin className="size-4" aria-hidden="true"/> Mangaluru launch special</p>
          <h2 className="font-display mt-4 text-h2 leading-tight">Mangaluru, this one&apos;s for you!</h2>
          <p className="mt-4">Building a new business? Let&apos;s give you a head start.</p>
          <p className="mt-3 leading-relaxed text-muted">For eligible startups and new businesses looking to organise their leads, customers and marketing operations. No CRM subscription cost for the first three months. Just the tools to get started.</p>
          <div className="mt-6"><Button href={enquiry}>Claim Your Early Access</Button></div>
          <p className="mt-4 text-xs text-muted">Eligibility and programme terms apply. Third-party service charges may apply.</p>
        </div>
      </div>
    </PortfolioReveal>

    <PortfolioReveal className="relative mt-14 overflow-hidden rounded-[2rem] border border-ink/10 bg-card px-6 py-12 text-center md:mt-20 md:px-12 md:py-16">
      <div className="mx-auto grid size-12 place-items-center rounded-full border border-ink/10 bg-sand"><CalendarDays className="size-6" aria-hidden="true"/></div>
      <p className="eyebrow mt-5">The countdown to smarter business starts now</p>
      <h2 className="font-display mt-5 text-[clamp(3rem,8vw,6.5rem)] leading-none">January <span className="accent-serif">2027.</span></h2>
      <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">Something exciting is taking shape. We&apos;re putting the finishing touches on Saltsnap CRM. Be among the first to experience it.</p>
      <div className="mt-7 flex justify-center"><Button href={enquiry}>Join the Waitlist</Button></div>
      <div className="mx-auto mt-10 max-w-2xl border-t border-ink/10 pt-6"><p className="font-display text-xl leading-tight">Capture Leads. Build Relationships. Grow Business.</p><p className="mt-2 text-sm text-muted">One platform. A better way to grow.</p></div>
    </PortfolioReveal>
  </article>;
}
