import Link from "next/link";
import type { SiteLink } from "@/lib/hire";

export default function LinkList({
  title,
  intro,
  links,
  id,
}: {
  title: string;
  intro?: string;
  links: SiteLink[];
  id: string;
}) {
  if (!links.length) return null;
  return (
    <section className="related" aria-labelledby={id}>
      <div className="container">
        <h2 id={id}>{title}</h2>
        {intro ? <p className="link-list__intro">{intro}</p> : null}
        <ul className="link-list">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <Link href={link.href}>{link.label}</Link>
              {link.note ? <span className="link-list__note">{link.note}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
