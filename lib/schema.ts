import { agency, platforms, profile } from "@/data/profile";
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
        jobTitle: "Full-stack web, mobile and game developer",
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
          "Full-stack websites, Flutter and React Native apps, mobile games in Godot and Unity, and UI/UX design. Based in Bangladesh.",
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
