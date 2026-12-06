"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Analytics" },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/content?kind=project", label: "Projects" },
  { href: "/admin/content?kind=service", label: "Services" },
  { href: "/admin/content?kind=testimonial", label: "Testimonials" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="admin">
      <nav className="admin__nav" aria-label="Dashboard">
        <strong>Studio</strong>
        {links.map((link) => {
          const path = link.href.split("?")[0];
          const selected = path === "/admin" ? pathname === "/admin" : pathname.startsWith(path);
          return (
            <Link key={link.href} href={link.href} aria-current={selected ? "page" : undefined}>
              {link.label}
            </Link>
          );
        })}
        <span className="spacer" />
        <Link href="/">View site</Link>
        <button type="button" onClick={logout}>
          Log out
        </button>
      </nav>
      <div className="admin__main">{children}</div>
    </div>
  );
}
