import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactBlock from "@/components/ContactBlock";
import LinkList from "@/components/LinkList";
import PlatformIcon from "@/components/PlatformIcon";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import BrowserFrame from "@/components/BrowserFrame";
import StageCover from "@/components/StageCover";
import { platforms, profile } from "@/data/profile";
import { services } from "@/data/services";
import { getProjects, getServices } from "@/lib/content";
import { outcomeFor } from "@/data/outcomes";
import { categoryLabel, groupFor, fullPageFor, nameFor, relatedWorkFor, stageFor } from "@/data/showcase";
import JsonLd from "@/components/JsonLd";
import { serviceJsonLd } from "@/lib/schema";
import { linksOnService } from "@/lib/hire";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getServices()).find((item) => item.id === slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata(`/services/${service.id}`, {
    title: service.title,
    description: service.description,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = (await getServices()).find((item) => item.id === slug);
  if (!service) notFound();

  const related = relatedWorkFor(service.id, await getProjects()).map((study) => ({
    id: study.id,
    client: nameFor(study),
    category: categoryLabel(study.category),
    outcome: outcomeFor(study),
    image: study.layout === "game" ? (study.gallery?.[0] ?? study.image) : study.image,
    group: groupFor(study),
    frame: study.layout === "phone" || study.layout === "game" ? "phone" as const : "browser" as const,
    stage: stageFor(study.id),
    fullPage: fullPageFor(study.id),
  }));

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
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
                { href: "/#services", label: "Services" },
                { href: `/services/${service.id}`, label: service.title },
              ]}
            />
            <h1>{service.title}</h1>
            <p>{service.description}</p>
          </div>
        </section>

        <div className="container svc">
          <div className="svc__main">
            <section>
              <h2>{service.tagline}</h2>
              <p>{service.longDescription}</p>
            </section>

            {service.benefits?.length ? (
              <section>
                <h2>What you get</h2>
                <ul className="ticks">
                  {service.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {service.process?.length ? (
              <section>
                <h2>How it works</h2>
                <ol className="svc-steps">
                  {service.process.map((step, index) => (
                    <li key={step.step}>
                      <span className="steps__n">{index + 1}</span>
                      <strong>{step.step}</strong>
                      <p>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
          </div>

          <aside className="cs-aside" aria-label="Service summary">
            <dl>
              {service.deliverables?.length ? (
                <div>
                  <dt>Deliverables</dt>
                  <dd>
                    <ul className="ticks">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <Check aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {service.technologies?.length ? (
                <div>
                  <dt>Tools</dt>
                  <dd>
                    <ul className="chips">
                      {service.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
            </dl>
            <a
              className="btn btn--whatsapp"
              href={profile.whatsapp.href}
              target="_blank"
              rel="noreferrer"
            >
              <PlatformIcon name="whatsapp" />
              Ask on WhatsApp
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Send your project
            </a>
            <a
              className="btn btn--ghost"
              href={platforms.fiverr.href}
              target="_blank"
              rel="noreferrer"
            >
              <PlatformIcon name="fiverr" />
              Order on Fiverr
            </a>
          </aside>
        </div>

        {related.length ? (
        <section className="related" aria-labelledby="related-title">
          <div className="container">
            <header className="section-head">
              <h2 id="related-title">Work in this area</h2>
              <p>Projects from this line of work. Each one has a short case study.</p>
            </header>
            <ul className="tiles">
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={`/case-studies/${item.id}`} className="tile">
                    <div
                      className={`stage stage--sm stage--cover${item.frame === "phone" ? " stage--phone" : ""}${item.fullPage ? " stage--scroll" : ""}`}
                      style={{ "--stage": item.stage } as React.CSSProperties}
                    >
                      {item.frame === "phone" ? (
                        <div className="phone">
                          {/* eslint-disable-next-line @next/next/no-img-element -- related cards reuse the same unoptimized shots */}
                          <img src={item.image} alt={`${item.client}, ${item.category}`} />
                        </div>
                      ) : (
                        <BrowserFrame
                          src={item.image}
                          alt={`${item.client}, ${item.category}`}
                          fullPage={item.fullPage}
                          sizes="(max-width: 600px) 92vw, 400px"
                        />
                      )}
                      <StageCover
                        title={item.client}
                        category={item.category}
                        image={item.image}
                        frame={item.frame}
                      />
                    </div>
                    <span className="tile__kind">{item.outcome ?? item.category}</span>
                    <strong>{item.client}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        ) : null}

        <LinkList
          id="service-hire"
          title="Hire for this kind of work"
          links={linksOnService(service.id)}
        />
        <ContactBlock />
      </main>
      <SiteFooter />
    </>
  );
}
