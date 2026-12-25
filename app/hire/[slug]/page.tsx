import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import ContactBlock from "@/components/ContactBlock";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import LinkList from "@/components/LinkList";
import PlatformIcon from "@/components/PlatformIcon";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { platforms, profile } from "@/data/profile";
import { hireCluster, hireClusters, pillarLinks, studiesFor } from "@/lib/hire";
import { listPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { liveFor } from "@/data/showcase";

const steps = [
  "A short call or chat. You explain the goal in ordinary language.",
  "A written plan and a price, split into milestones, before any build starts.",
  "A preview you can click or install while the work is going on.",
  "Launch and handover. The code and the accounts are yours.",
];

export function generateStaticParams() {
  return hireClusters.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cluster = hireCluster(slug);
  if (!cluster) return { title: "Not found" };
  return pageMetadata(`/hire/${cluster.slug}`, {
    title: cluster.title,
    description: cluster.description,
  });
}

export default async function HireClusterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cluster = hireCluster(slug);
  if (!cluster) notFound();
  const posts = await listPublishedPosts();
  const groups = pillarLinks(cluster, posts);
  const studies = studiesFor(cluster);
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cluster.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={faq} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="page-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/hire", label: "Hire" },
                { href: `/hire/${cluster.slug}`, label: cluster.name },
              ]}
            />
            <h1>{cluster.h1}</h1>
            <p>{cluster.description}</p>
          </div>
        </section>

        <div className="container svc">
          <div className="svc__main">
            <section>
              <h2>What this is</h2>
              {cluster.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            <section>
              <h2>What he builds</h2>
              <ul className="ticks">
                {cluster.builds.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Work that fits</h2>
              <ul className="link-list">
                {studies.map((study) => {
                  const link = groups.studies.find((item) => item.href.endsWith(`/${study.id}`));
                  const live = liveFor(study.id);
                  return (
                    <li key={study.id}>
                      <Link href={`/case-studies/${study.id}`}>{link?.label ?? study.title}</Link>
                      {link?.note ? <span className="link-list__note">{link.note}</span> : null}
                      {live ? <span className="link-list__note">{live.replace(/^https?:\/\//, "")}</span> : null}
                    </li>
                  );
                })}
              </ul>
            </section>
            <section>
              <h2>How a project runs</h2>
              <ol className="svc-steps">
                {steps.map((step, index) => (
                  <li key={step}>
                    <span className="steps__n">{index + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <p>
                The longer version for someone who is not technical is on the <Link href="/hire">hiring guide</Link>.
              </p>
            </section>
          </div>
          <aside className="cs-aside" aria-label="How to hire">
            <p>Book a call, send the project, or hire through a profile. A price is written down before the build.</p>
            <a className="btn btn--whatsapp" href={profile.whatsapp.href} target="_blank" rel="noreferrer">
              <PlatformIcon name="whatsapp" />
              Ask on WhatsApp
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Email {profile.shortName}
            </a>
            <a className="btn btn--ghost" href={platforms.fiverr.href} target="_blank" rel="noreferrer">
              <PlatformIcon name="fiverr" />
              Hire on Fiverr
            </a>
            <a className="btn btn--ghost" href={platforms.upwork.href} target="_blank" rel="noreferrer">
              <PlatformIcon name="upwork" />
              Hire on Upwork
            </a>
            <a className="btn btn--ghost" href={platforms.toptal.href} target="_blank" rel="noreferrer">
              <PlatformIcon name="toptal" />
              Toptal résumé
            </a>
          </aside>
        </div>

        <LinkList
          id="hire-services"
          title="Services that cover this"
          links={groups.serviceLinks}
        />
        <LinkList
          id="hire-siblings"
          title="Other ways to hire him"
          intro="Each of these is a different kind of job. The anchor is the kind of work, not a repeated slogan."
          links={[
            ...groups.siblings,
            { href: "/case-studies", label: "The full case-study list" },
            { href: "/blog", label: "Notes on how the work is done" },
            { href: "/hire", label: "Start here if you are not technical" },
          ]}
        />
        <LinkList id="hire-answers" title="Straight answers" links={groups.answers} />
        <LinkList id="hire-notes" title="Notes" links={groups.notes} />

        <section className="faq" aria-labelledby="cluster-faq">
          <div className="container faq__grid">
            <h2 id="cluster-faq">Questions before you hire</h2>
            <div className="faq__list">
              {cluster.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <ContactBlock />
      </main>
      <SiteFooter />
    </>
  );
}
