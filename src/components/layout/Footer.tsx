import Link from "next/link";
import { footerNav, legalNav, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { tornClipPath } from "@/components/art";
import { Logo } from "./Logo";

const groups = [
  {title: "Quick links", links: footerNav.filter(l => ["/", "/videos", "/categories", "/creators", "/about", "/services"].includes(l.href))},
  {title: "Work with us", links: footerNav.filter(l => !["/", "/videos", "/categories", "/creators", "/about", "/services"].includes(l.href))},
  {title: "Trust & transparency", links: legalNav},
];
export function Footer() {
  return (
    <footer className="mt-auto bg-night pt-7 text-white" style={{ clipPath: tornClipPath({ bottom: false, amp: 12, seed: 41 }) }}>
      <div className="container-site grid gap-5 pb-5 lg:grid-cols-[1fr_2.5fr]">
        <div><Logo light /><p className="mt-2 text-sm text-white/70">{site.eyebrow}</p><p className="hand mt-4 text-2xl text-coral">{site.tagline}</p><div className="mt-4"><SocialLinks /></div></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {groups.map(group => <div key={group.title}><h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-coral">{group.title}</h2><ul className="space-y-1.5 text-sm text-white/80">{group.links.map(l => <li key={l.href}>{l.href.startsWith("https://") ? <a href={l.href} className="transition-colors hover:text-coral">{l.label}</a> : <Link href={l.href} className="transition-colors hover:text-coral">{l.label}</Link>}</li>)}</ul></div>)}
        </nav>
      </div>
      <div className="border-t border-white/10"><div className="container-site py-3 text-xs text-white/55">© {new Date().getFullYear()} Salt Snap. All rights reserved.</div></div>
    </footer>
  );
}
