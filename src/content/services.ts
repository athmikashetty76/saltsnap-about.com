import type { LucideIcon } from "lucide-react";
import { Clapperboard, Users, Megaphone, PartyPopper, Mic, Sparkles, Handshake, TrendingUp, Search, Landmark, BrainCircuit } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  { slug: "digital-marketing", title: "Digital Marketing", icon: TrendingUp, summary: "Connect digital strategy with measurable business growth.", points: ["Social media management", "Performance marketing (Google & Meta Ads)", "SEO & Google Business Profile", "Website development", "Lead generation campaigns", "Marketing automation", "Email & WhatsApp marketing"] },
  { slug: "content-production", title: "Video & Social Content", icon: Clapperboard, summary: "Reels, shorts and long-form stories shot, edited and packaged for the platforms your audience actually lives on.", points: ["Concept & scripting", "Shoot & edit", "Platform-native formats", "Monthly content calendars", "Reels and short-form videos", "Corporate videos", "Founder interviews", "Product videos", "Studio-based content production", "Food and hospitality reviews", "Video podcasts", "UGC content production"] },
  { slug: "influencer-marketing", title: "Influencer / Creator Marketing", icon: Users, summary: "Creator partnerships that feel like recommendations from a friend — matched to your brand, city and audience.", points: ["Campaign strategy", "Briefing & approvals", "Reporting", "Influencer discovery and onboarding", "Influencer campaign management", "Brand collaborations", "UGC campaigns", "Influencer performance tracking", "Creator marketplace"] },
  { slug: "pr-brand-communication", title: "PR & Brand Storytelling", icon: Megaphone, summary: "Launch stories, press moments and brand narratives built for South Indian audiences.", points: ["Brand storytelling", "Launch campaigns", "Media outreach", "Community management", "Business Stories — develop, produce and feature business stories on agreed Saltsnap channels", "Founder Stories — founder interviews and storytelling, subject to the agreed package", "Startup PR", "Brand spotlight", "Digital press releases", "Media coverage", "Online reputation management", "Executive profiling", "Brand communication"] },
  { slug: "event-coverage", title: "Event Coverage", icon: PartyPopper, summary: "Fast-turnaround reels, recaps and behind-the-scenes coverage for launches, festivals and gigs.", points: ["Same-day reels", "Aftermovies", "Live social coverage", "Photo stories", "Pre-event promotional reels", "Photography and videography", "Voxpop interviews", "Four edited reels", "Event highlight video", "Post-event reels within 48 hours"] },
  { slug: "voxpop-campaigns", title: "Voxpop Campaigns", icon: Mic, summary: "Real opinions from real people — street and campus voxpops designed around your product or message.", points: ["Question design", "On-ground hosts", "Location scouting", "Cut-downs for every platform"] },
  { slug: "experiential-marketing", title: "Experiential Marketing", icon: Sparkles, summary: "On-ground activations that people want to film, share and talk about.", points: ["Activation concepts", "Pop-ups & stunts", "Creator-led experiences", "Content capture", "Brand activations", "Product launches", "Corporate events", "Influencer meetups", "College activations", "Event promotions", "On-ground brand experiences"] },
  { slug: "brand-collaborations", title: "Brand Collaborations", icon: Handshake, summary: "Integrated collaborations with restaurants, venues and brands, told in the Salt Snap voice.", points: ["Food & venue features", "Product integrations", "Series sponsorships", "Co-created formats"] },
  { slug: "political-consulting", title: "Political Consulting", icon: Landmark, summary: "Strategy, communication and campaign technology for political organisations.", points: ["Political campaign strategy", "Political branding & positioning", "Social media campaigns for candidates", "Digital election campaigns", "Constituency research", "Public sentiment and social listening", "Campaign communication strategy", "Political content production", "Campaign technology implementation"] },
  { slug: "research-intelligence", title: "Research & Social Intelligence", icon: Search, summary: "Understand audiences, markets and campaign performance.", points: ["Social media listening", "Competitor intelligence", "Brand sentiment analysis", "Consumer insights", "Market research", "Campaign performance intelligence", "Industry trend monitoring"] },
  { slug: "marketing-technology", title: "Marketing Technology & AI Solutions", icon: BrainCircuit, summary: "Connect marketing workflows with technology and automation.", points: ["Saltsnap CRM implementation", "AI sales agents", "Lead management automation", "WhatsApp automation", "Marketing dashboards", "Campaign tracking systems", "Custom marketing technology solutions"] },
];

export const serviceGroups = [
 {title:"Digital Marketing",slugs:["digital-marketing","political-consulting","research-intelligence"]},
 {title:"PR & Brand Storytelling",slugs:["pr-brand-communication","brand-collaborations"]},
 {title:"Influencer / Creator Marketing",slugs:["influencer-marketing","experiential-marketing"]},
 {title:"Video & Social Content",slugs:["content-production","event-coverage","voxpop-campaigns"]},
 {title:"Saltsnap CRM",slugs:["marketing-technology"]},
];
