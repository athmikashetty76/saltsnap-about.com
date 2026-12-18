import type { CategorySlug } from "./categories";

export type Creator = {
  slug: string;
  name: string;
  role: string;
  city?: string;
  bio: string;
  chapter: string;
  highlights: string[];
  image: string;
  focus: CategorySlug[];
  namePending?: boolean;
  /** Personal Instagram handle — only add once verified with the creator */
  instagram?: string;
};

export const creators: Creator[] = [
  { slug: "aldrin-fernandes", name: "Aldrin Fernandes", role: "Content Creator · Presenter · Model", chapter: "", highlights: [], image: "/images/creator-aldrin.webp", focus: [], bio: "Originally from Mangalore and currently based in Bangalore, Aldrin Fernandes is a content creator, presenter, and commercial model with a passion for storytelling and creative expression.\n\nWith experience collaborating across lifestyle, fashion, hospitality, and consumer brands, Aldrin brings ideas to life through engaging content, authentic storytelling, and a strong on-camera presence.\n\nCombining creativity, versatility, and an eye for detail, Aldrin enjoys creating meaningful brand experiences and connecting brands with their audiences." },
  {"slug": "priyana-dsouza", "name": "Priyana Dsouza", "role": "Brand Presenter & Key Member", "chapter": "Since 2024", "highlights": ["Brand presentation", "Talent development", "Creative campaigns"], "image": "/images/creator-priyana.webp", "focus": [], "bio": "Priyana's journey with Saltsnap began in 2024, when she was identified as someone with potential despite having no prior experience as a content creator or on-camera presenter. Saltsnap recognised that potential, gave her the opportunity and provided a platform to discover and develop her talent.\n\nFrom her first steps in front of the camera to becoming one of the most recognisable faces of Saltsnap, her journey has been remarkable. She has represented several leading brands across campaigns managed by Saltsnap, becoming an integral part of the company's creative and content journey.\n\nToday, Priyana stands as one of the strong pillars of Saltsnap, representing the growth, opportunities and talent development that have been part of the company's story."},
  {"slug": "creator-4", "name": "Priya", "role": "Vox Pop Lead & On-camera Presenter", "chapter": "Saltsnap Bangalore", "highlights": ["Street interviews", "Vox Pop team", "First million video views"], "image": "/images/creator-4-new.webp", "focus": [], "bio": "Priya is one of the recognisable faces of Saltsnap Bangalore and a key member of its Vox Pop team. Through her engaging on-camera presence and ability to connect with people, she has helped make Saltsnap's street interviews and public conversations a popular part of its content identity.\n\nHer videos have gone viral across social media platforms, playing a significant role in helping Saltsnap achieve its first million video views. That milestone remains a memorable chapter in the company's journey.\n\nAs a key contributor to Saltsnap's Vox Pop vertical, Priya continues to represent the brand's spirit of authentic storytelling, public engagement and relatable content."},
  {"slug": "creator-5", "name": "Vinol", "role": "Brand Collaborator", "chapter": "Since 2023", "highlights": ["Declub Qatar FIFA World Cup campaign", "On-camera presentation", "Brand collaborations"], "image": "/images/creator-5-new.webp", "focus": [], "bio": "Vinol was identified by Saltsnap in 2023 for the Declub Qatar FIFA World Cup promotional campaign, marking the beginning of his association with the brand. Since then, he has been part of several collaborations and promotional projects with Saltsnap.\n\nWith his on-camera presence and ability to connect with audiences, Vinol has contributed to select brand campaigns and content collaborations.\n\nHe remains open to future collaborations with Saltsnap as the company enters its next phase of growth, exploring new opportunities and creative partnerships."},
];

export const getCreator = (slug: string) => creators.find((c) => c.slug === slug);
