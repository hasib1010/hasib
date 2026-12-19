import { fileAnswers } from "@/lib/agent/answers";
import { hireCluster, hireClusters, type HireCluster } from "@/data/hire-clusters";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { categoryLabel } from "@/data/showcase";
import type { CaseStudy } from "@/types";
import type { Post } from "@/lib/posts";

export type SiteLink = { href: string; label: string; note?: string };

export function isConceptStudy(study: CaseStudy) {
  return /concept/i.test(`${study.client} ${study.category} ${study.role ?? ""}`);
}

export function studyById(id: string) {
  return caseStudies.find((item) => item.id === id);
}

export function clustersForStudy(id: string) {
  return hireClusters.filter((item) => item.studyIds.includes(id));
}

export function clustersForService(id: string) {
  return hireClusters.filter((item) => item.serviceIds.includes(id));
}

function hash(value: string) {
  let n = 0;
  for (let i = 0; i < value.length; i += 1) n = (n + value.charCodeAt(i) * (i + 1)) % 997;
  return n;
}

export function clusterAnchor(cluster: HireCluster, seed: string) {
  return cluster.anchors[hash(seed) % cluster.anchors.length];
}

export function studyAnchor(study: CaseStudy, seed: string) {
  const concept = isConceptStudy(study);
  const options = concept
    ? [`${study.title} (concept)`, `${categoryLabel(study.category)}`, `the ${study.title} demonstration`]
    : [study.title, `${study.client}`, `${study.title} case study`];
  return options[hash(`${seed}:${study.id}`) % options.length];
}

export function studiesFor(cluster: HireCluster) {
  return cluster.studyIds.map(studyById).filter((item): item is CaseStudy => Boolean(item));
}

export function postsForCluster(cluster: HireCluster, posts: Post[]) {
  return posts
    .filter((post) => {
      const hay = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.content_md}`.toLowerCase();
      return cluster.postNeedles.some((needle) => hay.includes(needle));
    })
    .slice(0, 4);
}

/** Outbound links for a pillar page. Anchors change with the source slug. */
export function pillarLinks(cluster: HireCluster, posts: Post[]) {
  const studies: SiteLink[] = studiesFor(cluster).map((study) => ({
    href: `/case-studies/${study.id}`,
    label: studyAnchor(study, cluster.slug),
    note: isConceptStudy(study) ? "Concept demonstration" : undefined,
  }));
  const serviceLinks: SiteLink[] = cluster.serviceIds.map((id) => {
    const service = services.find((item) => item.id === id);
    return { href: `/services/${id}`, label: service?.title ?? id };
  });
  const siblings: SiteLink[] = hireClusters
    .filter((item) => item.slug !== cluster.slug)
    .map((item) => ({
      href: `/hire/${item.slug}`,
      label: clusterAnchor(item, cluster.slug),
    }));
  const known = fileAnswers();
  const answers: SiteLink[] = cluster.answerSlugs.map((slug) => ({
    href: `/agent/answers/${slug}`,
    label: known.find((item) => item.slug === slug)?.question ?? slug,
  }));
  const notes: SiteLink[] = postsForCluster(cluster, posts).map((post) => ({
    href: `/blog/${post.slug}`,
    label: post.title,
  }));
  return { studies, serviceLinks, siblings, answers, notes };
}

export function linksOnStudy(study: CaseStudy): SiteLink[] {
  const clusters = clustersForStudy(study.id).map((cluster) => ({
    href: `/hire/${cluster.slug}`,
    label: clusterAnchor(cluster, study.id),
  }));
  const siblings = clustersForStudy(study.id)
    .flatMap((cluster) => studiesFor(cluster))
    .filter((item) => item.id !== study.id)
    .filter((item, index, list) => list.findIndex((other) => other.id === item.id) === index)
    .slice(0, 4)
    .map((item) => ({
      href: `/case-studies/${item.id}`,
      label: studyAnchor(item, study.id),
      note: isConceptStudy(item) ? "Concept demonstration" : undefined,
    }));
  const service = clustersForStudy(study.id)[0]?.serviceIds[0];
  const serviceLink = service
    ? [{ href: `/services/${service}`, label: services.find((item) => item.id === service)?.title ?? "Service" }]
    : [];
  return [...clusters, ...serviceLink, ...siblings];
}

export function linksOnService(serviceId: string): SiteLink[] {
  return clustersForService(serviceId).map((cluster) => ({
    href: `/hire/${cluster.slug}`,
    label: clusterAnchor(cluster, serviceId),
  }));
}

export function linksOnPost(post: Post): SiteLink[] {
  const hay = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.content_md}`.toLowerCase();
  const matched = hireClusters.filter((cluster) => cluster.postNeedles.some((needle) => hay.includes(needle)));
  const clusters = (matched.length ? matched : hireClusters.slice(0, 1)).map((cluster) => ({
    href: `/hire/${cluster.slug}`,
    label: clusterAnchor(cluster, post.slug),
  }));
  return [{ href: "/hire", label: "Hiring if you are not technical" }, ...clusters];
}

export { hireCluster, hireClusters };
