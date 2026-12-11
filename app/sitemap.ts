import type { MetadataRoute } from "next";
import { agentPaths } from "@/lib/agent/documents";
import { hireClusters } from "@/data/hire-clusters";
import { getProjects, getServices } from "@/lib/content";
import { listPublishedPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = await listPublishedPosts();
  const [caseStudies, services] = await Promise.all([getProjects(), getServices()]);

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
    {
      url: absoluteUrl("/blog"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/hire"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  for (const post of posts) {
    pages.push({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updated_at),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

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

  for (const cluster of hireClusters) {
    pages.push({
      url: absoluteUrl(`/hire/${cluster.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const path of await agentPaths()) {
    pages.push({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.5,
    });
  }

  return pages;
}
