import type { CategorySlug } from "./categories";

export type Video = {
  slug: string;
  /** Official Instagram reel ID — playback uses Instagram's own embed. */
  reelId: string;
  platform?: "instagram" | "youtube" | "drive";
  format?: "short" | "video";
  views?: number;
  publishedAt?: string;
  likes?: number;
  categoryLabel?: string;
  title: string;
  /** Optional coral-highlighted part of the title */
  highlight?: string;
  description: string;
  category: CategorySlug | "creator-stories" | "uncategorized";
  thumbnail: string;
  location: string;
  featured?: boolean;
};

const suppliedPostIds = new Set(["DJ_G_HARKAH","DCb2Wh2vzz0","DCO4Icwv5ce","C2AND6Js_w0","DOs9OjqkXUs","DHGkvAxTdBv","DLXlhdzTlUp","DMmgFHxiFsY","CwnbPn4PyYm","CwPmJsbMbLK","CvkOdRrN7vo","Cu4UjJiAUBu","CtzCPTXgvh-","CoZ_xnyg-ak","DKl5LerRP03","DLU0-tGxMGv","DSkDqwIgm3d","Cx2IpdqvuWe","DRcfOvHgV6s","DOYlcAJEfEo","C29_hswsfQR","DGTZKIkzwkz","DD6gHWfvgbJ","DSl_Lu4AhBG"]);
export const reelUrl = (id: string) => `https://www.instagram.com/${suppliedPostIds.has(id) ? "p" : "reel"}/${id}/`;
export const reelEmbedUrl = (id: string) => `${reelUrl(id)}embed/`;

/**
 * Reels supplied by the Salt Snap team. Titles and descriptions are working
 * copy taken from the design reference — confirm each one matches its reel.
 * View counts are intentionally not shown until they come from real analytics.
 */
export const videos: Video[] = [
  {
    slug: "bad-words-in-bangalore",
    reelId: "DHYqXInz_02",
    title: "Common Beep Words You Usually Hear in Bangalore",
    highlight: "You Usually Hear",
    description: "Real conversations. Real people. Unfiltered. We asked Bengaluru what they really hear on the streets.",
    category: "voxpop",
    thumbnail: "/images/featured-video.webp?v=068b6e96d45d",
    location: "Bengaluru",
    featured: true,
    publishedAt: "2025-03-19",
  },
  {
    slug: "seafood-boiled-bucket",
    reelId: "DKXAP3-zvmx",
    title: "Seafood Boiled Bucket Reaction",
    description: "A messy, glorious seafood bucket and the honest first-bite reactions that followed.",
    category: "food",
    thumbnail: "/images/thumb-seafood.webp?v=6d72f50b290c",
    location: "Mangaluru",
  },
  {
    slug: "manipal-students-said-what",
    reelId: "DXJhis4EbE-",
    title: "Manipal Students Said WHAT?!",
    description: "Campus voxpop — we hit Manipal with one question and the answers did not disappoint.",
    category: "voxpop",
    thumbnail: "/images/thumb-students.webp?v=187ab49ae2f9",
    location: "Manipal",
  },
  {
    slug: "creator-success-secrets",
    reelId: "DFkpXu7vzFz",
    title: "Creator Success Secrets",
    description: "Does posting every day matter? The Powerhouse shares advice and his journey from zero to 150K YouTube subscribers and 100K+ Instagram followers, as reported in the original reel caption. Location partner: Village Restaurant.",
    category: "creator-stories",
    categoryLabel: "Creator Stories",
    thumbnail: "/images/thumb-welcome.webp?v=04f8e26b09ed",
    location: "The Powerhouse",
  },
];

const youtubeEntries: Video[] = [
  { slug: "kashmiri-wazwan-bengaluru", reelId: "8ki9u3R1wZM", platform: "youtube", format: "short", title: "Trying Kashmiri Wazwan in Bengaluru", description: "Exploring authentic Kashmiri wazwan in Bengaluru.", category: "food", location: "Bengaluru", views: 303000, publishedAt: "2025-01-16", likes: 10000, thumbnail: "/images/youtube-8ki9u3R1wZM.webp?v=1" },
  ...([["fM08z5YADfs", "Kailash Smart Home", "lifestyle"], ["TBTuNoMX6YU", "Event Highlights", "entertainment"], ["8UPjcvYAYdc", "Up and Close with The Powerhouse", "creator-stories"], ["B6JrcdRwXSo", "TOBY: Interview with Raj B Shetty", "entertainment"], ["cE3KOWgCrlc", "The Story of Man-Kind: Boys Getting Nervous Around Girls", "entertainment"]] as const).map(([id,title,category]): Video => ({ slug: `youtube-${id.toLowerCase()}`, reelId: id, platform: "youtube", title, description: "Watch the original Salt Snap video on YouTube.", category, location: "", thumbnail: `/images/youtube-${id}.webp?v=1` })),
];
const newInstagramReels: Video[] = [
  {
    "slug": "tandoor-mangalore-special",
    "reelId": "C2AND6Js_w0",
    "platform": "instagram",
    "format": "short",
    "title": "24K Golden Anjal at Tandoor",
    "description": "A tasting of Tandoor Family Restaurant’s Golden Anjal, a kingfish fry coated in edible 24-carat gold.",
    "category": "food",
    "thumbnail": "/images/campaign-original-C2AND6Js_w0.webp?v=620b04d39301",
    "location": "Mangaluru"
  },
  {
    "slug": "secret-alchemist-street-reactions",
    "reelId": "DOYlcAJEfEo",
    "platform": "instagram",
    "format": "short",
    "title": "Secret Alchemist: Bengaluru Street Reactions",
    "description": "A street fragrance experience in collaboration with Secret Alchemist.",
    "category": "voxpop",
    "thumbnail": "/images/campaign-original-DOYlcAJEfEo.webp?v=fabf5d31",
    "location": "Bengaluru"
  },
  {
    "slug": "tandoor-seafood-platter",
    "reelId": "C29_hswsfQR",
    "platform": "instagram",
    "format": "short",
    "title": "Tandoor Seafood Platter",
    "description": "A shared seafood platter tasting at Tandoor Family Restaurant.",
    "category": "food",
    "thumbnail": "/images/campaign-original-C29_hswsfQR.webp?v=fabf5d31",
    "location": "Mangaluru"
  }
];
videos.push(...newInstagramReels);
export const homepageVideos = [...videos];
videos.push(...youtubeEntries);
export const suppliedReels: Video[] = [
  {
    "slug": "instagram-dj-g-harkah",
    "reelId": "DJ_G_HARKAH",
    "platform": "instagram",
    "format": "short",
    "title": "Seafood Boil Bucket at Tandoor",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "food",
    "thumbnail": "/images/reel-DJ_G_HARKAH.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dcb2wh2vzz0",
    "reelId": "DCb2Wh2vzz0",
    "platform": "instagram",
    "format": "short",
    "title": "A Hidden Food Gem in Mangalore",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "food",
    "thumbnail": "/images/reel-DCb2Wh2vzz0.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dco4icwv5ce",
    "reelId": "DCO4Icwv5ce",
    "platform": "instagram",
    "format": "short",
    "title": "Kaai Beach Restaurant – Udupi",
    "description": "A coastal dining experience at Kaai Beach Restaurant in Udupi, featuring local flavours and seaside views.",
    "category": "food",
    "thumbnail": "/images/reel-DCO4Icwv5ce.webp?v=fabf5d31",
    "location": "Udupi"
  },
  {
    "slug": "instagram-dos9ojqkxus",
    "reelId": "DOs9OjqkXUs",
    "platform": "instagram",
    "format": "short",
    "title": "Rapid Fire at Hollywood Lounge",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "voxpop",
    "thumbnail": "/images/reel-DOs9OjqkXUs.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dhgkvaxtdbv",
    "reelId": "DHGkvAxTdBv",
    "platform": "instagram",
    "format": "short",
    "title": "What Do You Miss About Your Ex?",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "voxpop",
    "thumbnail": "/images/reel-DHGkvAxTdBv.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dlxlhdztlup",
    "reelId": "DLXlhdzTlUp",
    "platform": "instagram",
    "format": "short",
    "title": "How Much Salary Do You Need to Live Comfortably in Mangalore?",
    "description": "A street interview exploring the cost of a comfortable lifestyle in Mangalore in 2025.",
    "category": "voxpop",
    "thumbnail": "/images/reel-DLXlhdzTlUp.webp?v=8c270b9dae7e",
    "location": "Mangaluru"
  },
  {
    "slug": "instagram-dmmgfhxifsy",
    "reelId": "DMmgFHxiFsY",
    "platform": "instagram",
    "format": "short",
    "title": "How Much Does a 3 BHK Cost in Mangalore?",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "voxpop",
    "thumbnail": "/images/reel-DMmgFHxiFsY.webp?v=543dd3d1135e",
    "location": ""
  },
  {
    "slug": "instagram-cwnbpn4pyym",
    "reelId": "CwnbPn4PyYm",
    "platform": "instagram",
    "format": "short",
    "title": "Tandoor Blind Taste Test",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "entertainment",
    "thumbnail": "/images/reel-CwnbPn4PyYm.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-cwpmjsbmblk",
    "reelId": "CwPmJsbMbLK",
    "platform": "instagram",
    "format": "short",
    "title": "Raj B Shetty on Toby",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "entertainment",
    "thumbnail": "/images/reel-CwPmJsbMbLK.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-cvkodrrn7vo",
    "reelId": "CvkOdRrN7vo",
    "platform": "instagram",
    "format": "short",
    "title": "Instagram Comments Be Like",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "entertainment",
    "thumbnail": "/images/reel-CvkOdRrN7vo.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-cu4ujjiaubu",
    "reelId": "Cu4UjJiAUBu",
    "platform": "instagram",
    "format": "short",
    "title": "Blindfolded Mangalorean Food Challenge",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "entertainment",
    "thumbnail": "/images/reel-Cu4UjJiAUBu.webp?v=c30e4413b599",
    "location": ""
  },
  {
    "slug": "instagram-ctzcptxgvh-",
    "reelId": "CtzCPTXgvh-",
    "platform": "instagram",
    "format": "short",
    "title": "Sustainable Fashion with EDI Style",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "lifestyle",
    "thumbnail": "/images/reel-CtzCPTXgvh-.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-coz-xnyg-ak",
    "reelId": "CoZ_xnyg-ak",
    "platform": "instagram",
    "format": "short",
    "title": "Saltsnap’s New Studio at SJEC",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "lifestyle",
    "thumbnail": "/images/reel-CoZ_xnyg-ak.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dkl5lerrp03",
    "reelId": "DKl5LerRP03",
    "platform": "instagram",
    "format": "short",
    "title": "RCB IPL Victory Celebration at Byg Brewski",
    "description": "Fans celebrate Royal Challengers Bengaluru’s first IPL title at a live screening at Byg Brewski.",
    "category": "entertainment",
    "thumbnail": "/images/reel-DKl5LerRP03.webp?v=20261218-hd4",
    "location": "Bengaluru"
  },
  {
    "slug": "instagram-dlu0-tgxmgv",
    "reelId": "DLU0-tGxMGv",
    "platform": "instagram",
    "format": "short",
    "title": "Luxury Living at Land Trades Pristine",
    "description": "Watch the original Saltsnap Instagram reel.",
    "category": "lifestyle",
    "thumbnail": "/images/reel-DLU0-tGxMGv.webp?v=fabf5d31",
    "location": ""
  },
  {
    "slug": "instagram-dskdqwigm3d",
    "reelId": "DSkDqwIgm3d",
    "platform": "instagram",
    "format": "short",
    "title": "Onyx Air Lounge × Boroka × Browncoat",
    "description": "Party highlights from Onyx Air Lounge & Kitchen in collaboration with Boroka and Browncoat Music.",
    "category": "lifestyle",
    "thumbnail": "/images/reel-DSkDqwIgm3d.webp?v=20261218-hd4",
    "location": "Mangaluru"
  },
  {
    "slug": "instagram-cx2ipdqvuwe",
    "reelId": "Cx2IpdqvuWe",
    "platform": "instagram",
    "format": "short",
    "title": "EDI Style – Fashion and Office Crush",
    "description": "A playful office comedy featuring EDI Style’s colourful fashion and a crush.",
    "category": "lifestyle",
    "thumbnail": "/images/reel-Cx2IpdqvuWe.webp?v=20261218-hd4",
    "location": "Mangaluru"
  },
  {
    "slug": "instagram-drcfovhgv6s",
    "reelId": "DRcfOvHgV6s",
    "platform": "instagram",
    "format": "short",
    "title": "Boroka Pong & Flip the Cup at Hollywood Lounge",
    "description": "Highlights from Boroka’s Pong and Flip the Cup event at Hollywood Lounge.",
    "category": "entertainment",
    "thumbnail": "/images/campaign-original-DRcfOvHgV6s.webp?v=fabf5d31",
    "location": "Mangaluru"
  },
  {
    "slug": "instagram-dgtzkikzwkz",
    "reelId": "DGTZKIkzwkz",
    "platform": "instagram",
    "format": "short",
    "title": "Swiggy Price Crash Campaign",
    "description": "A Swiggy food offers campaign featuring several local restaurants, including K9 Restro.",
    "category": "food",
    "thumbnail": "/images/campaign-original-DGTZKIkzwkz.webp?v=fabf5d31",
    "location": "Mangaluru"
  }
];
suppliedReels.push(
  { slug: "byg-brewski-campaign", reelId: "DD6gHWfvgbJ", platform: "instagram", format: "short", title: "Byg Brewski Campaign", description: "Watch the original campaign video on Instagram.", category: "uncategorized", thumbnail: "/images/reel-DD6gHWfvgbJ.webp?v=fabf5d31", location: "" },
  { slug: "instagram-dsl-lu4ahbg", reelId: "DSl_Lu4AhBG", platform: "instagram", format: "short", title: "Christmas Night Market 2025", description: "Festive moments from the Christmas Night Market by Stonebridge Entertainment, featuring Boroka.", category: "lifestyle", thumbnail: "/images/reel-DSl_Lu4AhBG.webp?v=20261218-hd4", location: "Mangaluru" }
);
videos.push(...suppliedReels);
// Suppress undated or unverified engagement counts until approved.
for (const video of videos) { delete video.likes; delete video.views; }
export const videoPlatform = (v: Video) => v.platform === "drive" ? "Google Drive" : v.platform === "youtube" ? "YouTube" : "Instagram";
export const videoUrl = (v: Video) => v.platform === "drive" ? `https://drive.google.com/file/d/${v.reelId}/view` : v.platform === "youtube" ? `https://www.youtube.com/watch?v=${v.reelId}` : reelUrl(v.reelId);
export const videoEmbedUrl = (v: Video) => v.platform === "drive" ? `https://drive.google.com/file/d/${v.reelId}/preview` : v.platform === "youtube" ? `https://www.youtube-nocookie.com/embed/${v.reelId}?playsinline=1` : reelEmbedUrl(v.reelId);
export const categoryLabel = (v: Video) => v.categoryLabel ?? (v.category === "uncategorized" ? "Video" : v.category.replace(/-/g, " "));
export const formatCount = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
export const featuredVideo = videos.find((v) => v.featured) ?? videos[0];
export const getVideo = (slug: string) => videos.find((v) => v.slug === (slug === "welcome-to-salt-snap" ? "creator-success-secrets" : slug));
