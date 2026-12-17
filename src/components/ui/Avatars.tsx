import Image from "next/image";
import { creators } from "@/content/creators";
import { site } from "@/content/site";

/** Overlapping community avatars + follower count. */
export function CommunityAvatars({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {creators.slice(0, compact ? 4 : 5).map((c) => (
          <span key={c.slug} className="relative size-9 overflow-hidden rounded-full border-2 border-paper bg-sand md:size-10">
            <Image src={c.image} alt="" fill sizes="40px" className="object-cover" />
          </span>
        ))}
      </div>
      <p className="text-xs leading-snug text-muted">
        {site.followers && <strong className="mr-1 text-base font-semibold text-ink">{site.followers}</strong>}
        {!site.followers ? "Follow our journey" : compact ? "followers" : (
          <>
            people follow our journey
            <br className="hidden sm:block" /> for real stories from South India.
          </>
        )}
      </p>
    </div>
  );
}
