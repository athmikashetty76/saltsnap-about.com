import Link from "next/link";
import { ArrowUpRight, Users, Megaphone, Video, Wallet, TrendingUp } from "lucide-react";

const areas = [{ label: "Leads", icon: Users }, { label: "Campaigns", icon: Megaphone }, { label: "Creators", icon: Video }, { label: "Expenses", icon: Wallet }, { label: "Growth", icon: TrendingUp }];

export function CrmCallout() {
  return (
    <section className="container-site py-6 md:py-8" aria-label="Saltsnap CRM">
      <div className="grid items-center gap-6 rounded-3xl border border-ink/10 bg-sand/70 p-6 md:grid-cols-2 md:p-8">
        <div>
          <p className="eyebrow">In development · Planned launch: 2027</p>
          <h2 className="font-display mt-3 text-h3">Saltsnap CRM</h2>
          <p className="mt-3 leading-relaxed text-muted">Technology for connected growth. A marketing CRM designed for agencies, creators and small businesses, bringing leads, campaigns, creators, expenses and business growth into one connected platform.</p>
          <Link href="/crm" className="mt-5 inline-flex items-center gap-2 font-medium underline underline-offset-4">Explore Saltsnap CRM <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-paper p-4">
          <p className="mb-3 text-xs text-muted">Planned product areas</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{areas.map(({label,icon:Icon}) => <li key={label} className="flex items-center gap-2 rounded-xl border border-ink/10 p-3 text-sm"><Icon className="size-5 shrink-0" aria-hidden="true" />{label}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
