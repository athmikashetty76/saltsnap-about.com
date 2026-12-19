export const site = {
  name: "salt.snap",
  tagline: "We help businesses get discovered, build influence and grow.",
  eyebrow: "South India's New Age Storytellers",
  description:
    "Real stories, digital marketing, content production, consulting and marketing technology from Bengaluru, Mangaluru and beyond.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://about.saltsnap.com").replace(/\/+$/, ""),
  /** Follower figure from the design brief — confirm before launch. */
  followers: null as string | null,
  founded: 2020 as number | null,
};

/**
 * Only verified, official profiles. Leave a value as null until the account is
 * confirmed — null entries are not rendered anywhere on the site.
 */
export const socials = {
  instagram: "https://www.instagram.com/salt.snap/",
  youtube: "https://www.youtube.com/@saltsnap",
  facebook: "https://www.facebook.com/saltsnap/",
  linkedin: "https://www.linkedin.com/company/saltsnap/",
  x: null as string | null,
};

/**
 * true while public/images still holds Unsplash demo photography.
 * Shows a small disclosure in the footer and on creator pages.
 * Set to false once every photo is an original Salt Snap photograph.
 */
export const PLACEHOLDER_MEDIA = true;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/videos", label: "Videos" },
  { href: "/categories", label: "Categories" },
  { href: "/creators", label: "Creators" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/crm", label: "Saltsnap CRM" },
];

export const footerNav = [
  ...nav,
  { href: "/work", label: "Our Work" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/collaborate", label: "Let’s Talk" },
  { href: "/advertise", label: "Advertise With Us" },
  { href: "https://saltsnap.com/", label: "Read Saltsnap ↗" },
];

export const legalNav = [
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/corrections-policy", label: "Corrections Policy" },
  { href: "/sponsored-content-policy", label: "Sponsored Content Policy" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

/**
 * Optional transparent PNG of the hero subject (same framing as hero-food.webp).
 * When set, the subject is layered so her head and hand break out of the photo
 * frame. Leave null until a real cut-out exists.
 */
export const heroCutout: string | null = null; // e.g. "/images/hero-food-cutout.png"
