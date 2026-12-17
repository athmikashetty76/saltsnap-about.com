import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/content/work";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { PortfolioReveal } from "@/components/ui/PortfolioReveal";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return services.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const s=services.find(c=>c.slug===slug);return s?{title:s.title,description:s.summary,alternates:{canonical:`/services/${slug}/`},openGraph:{title:s.title,description:s.summary}}:{};}
const relevant:Record<string,string[]>={"digital-marketing":["swiggy-price-crash-alert","tandoor-restaurant"],"content-production":["tandoor-restaurant","swiggy-price-crash-alert"],"experiential-marketing":["boroka-gin-tonic","byg-brewski"],"pr-brand-communication":["byg-brewski"]};
export default async function Page({params}:Props){const {slug}=await params;const s=services.find(c=>c.slug===slug);if(!s)notFound();const Icon=s.icon;const related=caseStudies.filter(c=>relevant[slug]?.includes(c.slug));return <article className="container-site pt-8 pb-20"><nav className="text-sm text-muted"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.title}</nav><header className="mt-8 rounded-3xl bg-sand p-7 md:p-12"><Icon className="size-10 text-coral"/>

<p className="eyebrow mt-5">
  Saltsnap services
</p><h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] mt-3">{s.title}</h1><p className="mt-4 max-w-2xl text-muted">{s.summary}</p><div className="mt-6"><Button href="/collaborate">Let&apos;s Talk</Button></div></header><PortfolioReveal className="mt-12"><h2 className="font-display text-h3">What we offer</h2><ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{s.points.map((p,i)=><li key={p} className="portfolio-card rounded-xl border border-ink/10 p-5"><span className="text-coral text-xs">{String(i+1).padStart(2,'0')}</span><h3 className="mt-2 font-medium">{p}</h3>{p==="Saltsnap CRM implementation"&&<Link className="mt-3 block text-sm text-coral" href="/crm">Planned 2027 launch →</Link>}</li>)}</ul></PortfolioReveal>{related.length>0&&<section className="mt-12"><h2 className="font-display text-h3">Related work</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{related.map(c=><CaseStudyCard key={c.slug} study={c}/>)}</div></section>}<section className="mt-12"><h2 className="font-display text-h3">Explore other services</h2><div className="mt-4 flex flex-wrap gap-3">{services.filter(c=>c.slug!==slug).map(c=><Link key={c.slug} href={`/services/${c.slug}`} className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:text-coral">{c.title}</Link>)}</div></section><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Service",name:s.title,description:s.summary,provider:{"@type":"Organization",name:"Saltsnap",url:site.url,"@id":`${site.url}/#organization`},url:`${site.url}/services/${slug}/`})}}/></article>}
