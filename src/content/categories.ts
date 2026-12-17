export type CategorySlug = "food" | "voxpop" | "entertainment" | "lifestyle";

export type Category = {
  slug: CategorySlug;
  title: string;
  short: string;
  description: string;
  image: string;
  /** object-position for the portrait card */
  focus?: string;
  /** Focal point for the wide category hero banner. */
  bannerFocus?: string;
};

export const categories: Category[] = [
  {
    slug: "food",
    title: "Food",
    short: "Food hunts, reviews and local favourites",
    description:
      "From coastal seafood shacks in Mangaluru to late-night darshinis in Bengaluru — honest food hunts, first-bite reactions and the people behind the plates.",
    image: "/images/cat-food.webp",
    bannerFocus: "50% 50%",
  },
  {
    slug: "voxpop",
    title: "Voxpop",
    short: "Real opinions from real people",
    description:
      "We take the mic to the streets, campuses and cafés of South India and ask the questions everyone is thinking. Unscripted, unfiltered and always fun.",
    image: "/images/cat-voxpop.webp",
    bannerFocus: "50% 32%",
  },
  {
    slug: "entertainment",
    title: "Entertainment",
    short: "Fun, culture and trending topics",
    description:
      "Gigs, festivals, pop culture, creator collabs and everything trending — told with local flavour and a lot of heart.",
    image: "/images/cat-entertainment.webp",
    bannerFocus: "50% 32%",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle",
    short: "Places, people and everyday stories",
    description:
      "Backwaters, beaches, neighbourhoods and the everyday rituals that make South India home. Travel and lifestyle stories, slow and cinematic.",
    image: "/images/cat-lifestyle.webp",
    bannerFocus: "50% 45%",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
