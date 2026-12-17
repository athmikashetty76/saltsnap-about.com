import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoBrowser } from "@/components/video/VideoBrowser";
import { socials } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Videos",
  description: "Food hunts, street voxpops, entertainment and lifestyle stories from Bengaluru, Mangaluru and across South India.",
  alternates: { canonical: "/videos/" },
};

export default function VideosPage() {
  return (
    <>
      <PageHeader compact eyebrow="Watch" title={<>Real people. <span className="accent">Real</span> stories.</>} intro="Search our latest reels or filter by category. Watch stories from our official Instagram and YouTube channels.">
        <div className="flex flex-wrap gap-3"><Button href={socials.instagram} external variant="outline">Follow on Instagram</Button>
        <Button href={socials.youtube} external variant="outline">Watch on YouTube</Button></div>
      </PageHeader>
      <Suspense fallback={<div className="container-site h-96" />}>
        <VideoBrowser />
      </Suspense>
    </>
  );
}
