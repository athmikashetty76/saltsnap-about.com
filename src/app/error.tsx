"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="container-site py-16"><h1 className="font-display text-3xl">Something went wrong.</h1><p className="mt-3">Please try again.</p><div className="mt-6 flex gap-4"><button type="button" onClick={reset} className="rounded-full bg-ink px-5 py-3 text-paper">Try again</button><Link href="/">Back to home</Link></div></section>;
}
