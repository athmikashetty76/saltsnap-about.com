import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site, socials } from "@/content/site";
import { VideoModalProvider } from "@/components/video/VideoModal";
import "./globals.css";

// Fonts are bundled in src/fonts (SIL Open Font License) so builds never depend on Google's servers.
const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});
const dmSans = localFont({ src: "../fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-dm-sans", display: "swap" });
const caveat = localFont({ src: "../fonts/caveat-latin-wght-normal.woff2", weight: "400 700", variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: `${site.eyebrow}. ${site.description}`,
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  keywords: ["Salt Snap", "Bengaluru", "Mangaluru", "South India", "food videos", "voxpop", "content production", "influencer marketing", "media house"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Salt Snap — Real Stories. Bigger Vibes." }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.tagline}`, description: site.description, images: ["/images/og-image.jpg"] },
  icons: { icon: { url: "/brand-favicon.png", type: "image/png", sizes: "64x64" } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCFBF8" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  colorScheme: "light dark",
};

/** Runs before paint: applies the saved theme, else the OS preference, and follows OS changes. */
const themeScript = `(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)');var s=localStorage.getItem('theme');var a=function(){var t=localStorage.getItem('theme')||(m.matches?'dark':'light');document.documentElement.dataset.theme=t;};a();if(!s)m.addEventListener('change',function(){if(!localStorage.getItem('theme'))a();});}catch(e){}})();`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: "Saltsnap",
  legalName: "Saltsnap Media Private Limited",
  url: site.url,
  description: site.description,
  logo: new URL("/logo/logo.webp", site.url).href,
  sameAs: Object.values(socials).filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${dmSans.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <VideoModalProvider>
          <Navbar />
          <main id="main" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
        </VideoModalProvider>
      </body>
    </html>
  );
}
