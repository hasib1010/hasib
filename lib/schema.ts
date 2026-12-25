import { agency, platforms, profile } from "@/data/profile";
import type { Post } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

const personId = `${absoluteUrl("/")}#person`;

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.shortName,
        url: absoluteUrl("/"),
        image: absoluteUrl(profile.portrait),
        jobTitle: "Developer for business websites, bookings, shops and apps",
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
          addressLocality: "Bangladesh",
        },
        sameAs: [
          platforms.fiverr.href,
          platforms.upwork.href,
          platforms.toptal.href,
          platforms.linkedin.href,
          agency.href,
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${absoluteUrl("/")}#business`,
        name: "Hasib Venture",
        url: absoluteUrl("/"),
        image: absoluteUrl("/og.png"),
        description:
          "Websites, booking flows, online shops and apps that help businesses take orders, cut admin, and run operations faster. Based in Bangladesh.",
        founder: { "@id": personId },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
        },
        priceRange: "$$",
      },
    ],
  };
}

function mediaUrl(url: string) {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return absoluteUrl(url);
}

export function blogPostingJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    datePublished: post.published_at ?? post.updated_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: absoluteUrl("/"),
    },
    image: [mediaUrl(post.cover_image_url || "/og.png")],
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    url: absoluteUrl(`/blog/${post.slug}`),
  };
}

export function serviceJsonLd(service: { id: string; title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: absoluteUrl(`/services/${service.id}`),
    provider: {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: absoluteUrl("/"),
    },
    areaServed: "Worldwide",
  };
}
