import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { href: string; label: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };

  return (
    <>
      <JsonLd data={data} />
      <nav className="crumbs" aria-label="Breadcrumb">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <span className="crumbs__item" key={`${item.href}-${item.label}`}>
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? <span aria-current="page">{item.label}</span> : <Link href={item.href}>{item.label}</Link>}
            </span>
          );
        })}
      </nav>
    </>
  );
}
