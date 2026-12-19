import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { videos } from "@/content/videos";
import { categories } from "@/content/categories";
import { caseStudies } from "@/content/work";
import { creators } from "@/content/creators";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/videos/", "/categories/", "/creators/", "/about/", "/services/",
    "/work/", "/case-studies/", "/collaborate/", "/privacy/", "/cookie-policy/",
    "/terms/", "/editorial-policy/", "/corrections-policy/", "/sponsored-content-policy/",
    "/advertise/", "/advertise/details/", "/crm/",
    ...services.map(s => `/services/${s.slug}/`),
    ...caseStudies.filter(c => !c.sample).map(c => `/case-studies/${c.slug}/`),
    ...videos.map(v => `/videos/${v.slug}/`),
    ...categories.map(c => `/categories/${c.slug}/`),
    ...creators.map(c => `/creators/${c.slug}/`),
  ];
  return [...new Set(paths)].map(path => ({ url: new URL(path, site.url).href }));
}
