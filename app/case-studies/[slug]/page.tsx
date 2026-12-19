import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import BrowserFrame from "@/components/BrowserFrame";
import GameStage from "@/components/GameStage";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactBlock from "@/components/ContactBlock";
import LinkList from "@/components/LinkList";
import PlatformIcon from "@/components/PlatformIcon";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { caseStudies } from "@/data/case-studies";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/content";
import { categoryLabel, fullPageFor, liveFor, nameFor, stageFor } from "@/data/showcase";
import { linksOnStudy } from "@/lib/hire";
import { pageMetadata, resolveShareImage } from "@/lib/seo";

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.id }));
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const studies = await getProjects();
  const study = studies.find((item) => item.id === slug);
  if (!study) return { title: "Case study not found" };
  return pageMetadata(`/case-studies/${study.id}`, {
    title: study.title,
    description: study.description,
    openGraph: {
      images: [await resolveShareImage(study.image, `${study.title} by Md Hasibul Hasan`)],
    },
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const studies = await getProjects();
  const index = studies.findIndex((item) => item.id === slug);
  if (index === -1) notFound();
  const study = studies[index];
  const next = studies[(index + 1) % studies.length];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="cs-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { href: "/", label: "Home" },
                { href: "/case-studies", label: "Case studies" },
                { href: `/case-studies/${study.id}`, label: study.title },
              ]}
            />
            <div className="cs-hero__top">
              <div>
                <p className="cs-hero__kind">{categoryLabel(study.category)}</p>
                <h1>{study.title}</h1>
              </div>
              <p>{study.description}</p>
            </div>
            {study.layout === "game" ? (
              <GameStage
                poster={study.image}
                icon="/work/gulpy/icon.webp"
                iconAlt={`${nameFor(study)} app icon`}
                phones={(study.gallery ?? []).map((src, index) => ({
                  src,
                  alt:
                    index === 0
                      ? `${nameFor(study)}, city level`
                      : `${nameFor(study)}, island level`,
                }))}
              />
            ) : study.layout === "phone" ? (
              <div
                className="stage stage--hero stage--phone"
                style={{ "--stage": stageFor(study.id) } as React.CSSProperties}
              >
                <div className="phone">
                  <Image
                    src={study.image}
                    alt={`${nameFor(study)} on a phone`}
                    width={390}
                    height={844}
                    priority
                    unoptimized
                  />
                </div>
              </div>
            ) : (
              <div
                className="stage stage--hero"
                style={{ "--stage": stageFor(study.id) } as React.CSSProperties}
              >
                <BrowserFrame
                  src={study.image}
                  alt={`${nameFor(study)} website`}
                  label={liveFor(study.id)?.replace(/^https?:\/\//, "") ?? nameFor(study)}
                  fit
                  fullPage={fullPageFor(study.id)}
                  priority
                  sizes="(max-width: 1200px) 92vw, 1000px"
                />
              </div>
            )}
          </div>
        </section>

        <div className="container cs-body">
          <aside className="cs-aside" aria-label="Project summary">
            <dl>
              <div>
                <dt>Client</dt>
                <dd>{study.client}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{categoryLabel(study.category)}</dd>
              </div>
              <div>
                <dt>My role</dt>
                <dd>{study.role ?? "Full-stack development"}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>
                  <ul className="chips">
                    {study.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            {liveFor(study.id) ? (
              <a
                className="btn btn--ghost"
                href={liveFor(study.id)}
                target="_blank"
                rel="noreferrer"
              >
                Visit live site
                <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
            <a
              className="btn btn--whatsapp"
              href={profile.whatsapp.href}
              target="_blank"
              rel="noreferrer"
            >
              <PlatformIcon name="whatsapp" />
              Discuss a similar project
            </a>
          </aside>

          <div className="cs-main">
            <section>
              <h2>The challenge</h2>
              <p>{study.challenge}</p>
            </section>
            <section>
              <h2>What I built</h2>
              <p>{study.solution}</p>
            </section>
            {study.gallery?.length && study.layout !== "game" ? (
              <section>
                <h2>On a phone</h2>
                <div className="cs-gallery">
                  {study.gallery.map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt={`${nameFor(study)} on a phone`}
                      width={315}
                      height={16000}
                      unoptimized
                      sizes="390px"
                    />
                  ))}
                </div>
              </section>
            ) : null}
            <section>
              <h2>What went live</h2>
              <ul className="shipped">
                {study.results.map((result) => (
                  <li key={result}>
                    <CheckCircle2 aria-hidden="true" />
                    {result}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <LinkList
          id="related-hiring"
          title="Related on this site"
          links={linksOnStudy(study)}
        />

        <section className="next-case container" aria-label="Next case study">
          <Link href={`/case-studies/${next.id}`}>
            <span>
              <small>Next case study</small>
              <strong>{next.title}</strong>
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </section>

        <ContactBlock title="Need something like this built?" />
      </main>
      <SiteFooter />
    </>
  );
}
