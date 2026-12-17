import { MapPin } from "lucide-react";
import { socials } from "@/content/site";
import { InstagramIcon, SocialLinks } from "./SocialIcons";

export function ContactAside() {
  return (
    <aside className="relative overflow-hidden rounded-[2rem_1.2rem_2.4rem_1.4rem] bg-peach p-6">
      <h2 className="font-display text-h3">Say hello</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">Reach us by DM on Instagram or through our enquiry form.</p>
      <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-ink px-5 text-sm font-medium text-paper hover:bg-coral hover:text-white">
        <InstagramIcon className="size-4" /> @salt.snap
      </a>
      <SocialLinks className="mt-4" />
      {process.env.NEXT_PUBLIC_CONTACT_EMAIL && <a className="mt-4 block break-all text-sm underline" href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</a>}
      {process.env.NEXT_PUBLIC_CONTACT_PHONE && <a className="mt-2 block text-sm underline" href={`tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE}`}>{process.env.NEXT_PUBLIC_CONTACT_PHONE}</a>}
      <ul className="mt-5 space-y-2 text-sm">
        {["Bengaluru", "Mangaluru", "and beyond…"].map((p) => (
          <li key={p} className="flex items-center gap-2">
            <MapPin className="size-4 text-coral" aria-hidden="true" /> {p}
          </li>
        ))}
      </ul>
      <p className="hand mt-5 -rotate-3 text-2xl">Good content brings people together.</p>
    </aside>
  );
}
