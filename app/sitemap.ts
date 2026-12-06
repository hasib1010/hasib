import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/case-studies"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  for (const study of caseStudies) {
    pages.push({
      url: absoluteUrl(`/case-studies/${study.id}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const service of services) {
    pages.push({
      url: absoluteUrl(`/services/${service.id}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return pages;
}
