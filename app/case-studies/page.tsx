import type { Metadata } from "next";
import ContactBlock from "@/components/ContactBlock";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkIndex from "@/components/WorkIndex";
import { getProjects } from "@/lib/content";
import { categoryLabel, groupFor, fullPageFor, nameFor, portfolioFrom, stageFor, workFrame } from "@/data/showcase";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata("/case-studies", {
  title: "Case studies",
  description:
    "Websites, the Elevate IT agency site, and the Android game Gulpy. Each case study says what it is and what Hasib built.",
});

export default async function CaseStudiesPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string }>;
}) {
  const { group } = await searchParams;
  const studies = portfolioFrom(await getProjects());
  const items = studies.map((study) => ({
    id: study.id,
    client: nameFor(study),
    category: categoryLabel(study.category),
    image: study.layout === "game" ? (study.gallery?.[0] ?? study.image) : study.image,
    group: groupFor(study),
    frame: workFrame(study),
    stage: stageFor(study.id),
    fullPage: fullPageFor(study.id),
  }));

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="page-hero">
          <div className="container">
            <h1>Projects, with a short account of each.</h1>
            <p>
              Websites, mobile work and Gulpy, the Android game. Open one for
              what it is and what I built.
            </p>
          </div>
        </section>

        <section className="case-index">
          <div className="container">
            <WorkIndex items={items} initial={group} />
          </div>
        </section>

        <ContactBlock title="Have a project like these?" />
      </main>
      <SiteFooter />
    </>
  );
}
