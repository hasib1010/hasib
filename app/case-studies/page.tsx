import type { Metadata } from "next";
import ContactBlock from "@/components/ContactBlock";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkIndex from "@/components/WorkIndex";
import { getProjects } from "@/lib/content";
import { outcomeFor } from "@/data/outcomes";
import { categoryLabel, groupFor, fullPageFor, nameFor, portfolioFrom, stageFor, workFrame } from "@/data/showcase";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata("/case-studies", {
  title: "Case studies",
  description:
    "Business case studies: the client's problem, what was built, and how it helps them take bookings, sell, or cut admin.",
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
    outcome: outcomeFor(study),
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
            <h1>What I did for other businesses.</h1>
            <p>
              Each case study is a business story: the problem, what was built,
              and how it helps the client take bookings, sell, or spend less
              time on admin.
            </p>
          </div>
        </section>

        <section className="case-index">
          <div className="container">
            <WorkIndex items={items} initial={group} />
          </div>
        </section>

        <ContactBlock title="Have a business problem like these?" />
      </main>
      <SiteFooter />
    </>
  );
}
