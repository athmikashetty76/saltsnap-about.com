import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Newspaper, Users, Smartphone, Video, LayoutTemplate, Camera, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import styles from "./Advertise.module.css";

export const metadata: Metadata = {
  title: "Advertise With Us",
  description: "Business storytelling, founder interviews, sponsored articles and creative campaigns with Saltsnap.",
  alternates: { canonical: "/advertise/" },
};

const formats = [
  { icon: Newspaper, title: "Sponsored articles", desc: "Business profiles, product launches and brand features." },
  { icon: Users, title: "Founder stories", desc: "Interviews and journeys behind the businesses." },
  { icon: Smartphone, title: "Social media campaigns", desc: "Reels, posts and collaborative promotions." },
  { icon: Video, title: "Video storytelling", desc: "Brand introductions, interviews and product showcases." },
  { icon: LayoutTemplate, title: "Display advertising", desc: "Website placements, subject to availability." },
  { icon: Camera, title: "Event & launch coverage", desc: "Photography, interviews and digital publication." },
];
const industries = ["Business & Startups", "Technology & AI", "Founder Stories", "Real Estate", "Food & Hospitality", "Marketing & Branding"];
const steps = ["Share & discuss", "Plan & quote", "Create & review", "Publish & report"];

export default function Page() {
  return <div className="container-site">
    <div className={styles.page}>
    <section className={`${styles.hero} grid items-center gap-6 md:grid-cols-2`} aria-labelledby="advertise-title">
      <div className={styles.heroCopy}>
        <p className="eyebrow mb-3">Advertise with Saltsnap</p>
        <h1 id="advertise-title" className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] text-balance">Your brand has a story. <span className="accent">Let&apos;s tell it.</span></h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted md:text-lg">Connect with audiences through meaningful business stories, creative campaigns and digital experiences.</p>
        <div className="mt-5"><Button href="/collaborate">Let&apos;s Talk</Button></div>
      </div>
      <figure className={styles.heroVisual}>
        <Link href="/collaborate" className={styles.heroPhoto} aria-label="Get in touch with Saltsnap for advertising"><Image src="/images/advertising-wide-banner.webp" alt="Advertise with Saltsnap: brand features, sponsored content, video campaigns and event partnerships" width={2000} height={741} sizes="(max-width: 767px) 90vw, 50vw" priority /></Link>
        <figcaption className="hand">Made for meaningful stories.</figcaption>
      </figure>
    </section>
    <section className={styles.section} aria-labelledby="formats-title">
      <h2 id="formats-title" className={`font-display text-h2 ${styles.heading}`}>Ways to work with us.</h2>
      <div className={styles.formats}>{formats.map(({icon:Icon,title,desc}) => <div key={title} className={styles.format}>
        <Icon size={23} strokeWidth={1.6} aria-hidden="true"/>
        <div><h3 className="font-display">{title}</h3><p>{desc}</p></div>
      </div>)}</div>
    </section>
    <section className={styles.section} aria-labelledby="industries-title">
      <h2 id="industries-title" className={`font-display text-h2 ${styles.heading}`}>Industries we cover.</h2>
      <ul className={styles.industries}>{industries.map(name => <li key={name}>{name}</li>)}</ul>
    </section>
    <section className={styles.section} aria-labelledby="process-title">
      <h2 id="process-title" className={`font-display text-h2 ${styles.heading}`}>From idea to impact.</h2>
      <ol className={styles.steps}>{steps.map((step,i) => <li key={step}><span className="hand" aria-hidden="true">0{i+1}</span><strong>{step}</strong></li>)}</ol>
    </section>
    <section className={styles.enquiry} aria-labelledby="enquiry-title">
      <div><h2 id="enquiry-title" className={`font-display text-h2 ${styles.heading}`}>Let&apos;s create <span className="accent">together.</span></h2>
      <p>Tell us about your brand and campaign requirements.</p>
      <div className={styles.actions}><Button href="/collaborate">Let&apos;s Talk</Button><a href="mailto:hello@saltsnap.com?subject=Advertising%20%26%20Partnership%20Enquiry">hello@saltsnap.com <ArrowUpRight size={14} aria-hidden="true"/></a></div></div>
      <div className={styles.enquiryPhoto}><Image src="/images/production-food.webp" alt="Saltsnap content production" fill sizes="140px" className="object-cover"/></div>
    </section>
    <div className={styles.disclosure}><p>Paid features are disclosed. Search rankings and Discover placement are not guaranteed.</p><nav aria-label="Advertising policies"><Link href="/advertise/details/">Advertising terms <ArrowUpRight size={13} aria-hidden="true"/></Link><Link href="/sponsored-content-policy/">Sponsored content policy <ArrowUpRight size={13} aria-hidden="true"/></Link></nav></div>
    </div>
  </div>;
}
