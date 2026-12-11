import type { Metadata } from "next";
import { Check } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactBlock from "@/components/ContactBlock";
import JsonLd from "@/components/JsonLd";
import LinkList from "@/components/LinkList";
import PlatformIcon from "@/components/PlatformIcon";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { beginnerAnswers } from "@/lib/agent/answers";
import { hireClusters } from "@/lib/hire";
import { platforms, profile } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/hire", {
  title: "Hire Hasib if you are not technical",
  description:
    "How to get a website or app built without learning to code, and how to hire Hasib on Fiverr, Upwork, or Toptal so the platform handles payment.",
});

const steps = [
  "A short call or chat. You explain the goal in ordinary language.",
  "A written plan and a price, split into milestones, before any build starts.",
  "A preview you can click or install while the work is going on.",
  "Launch and handover. The code and the accounts are yours.",
];

export default function HirePage() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: beginnerAnswers.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [item.direct, ...item.details].join(" "),
      },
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
              ]}
            />
            <h1>Hire Hasib if you are not technical</h1>
            <p>
              You do not need to learn to code. Describe what the business needs. Hasib designs and builds the website,
              app, or game, then hands it to you.
            </p>
          </div>
        </section>

        <div className="container svc">
          <div className="svc__main">
            <section>
              <h2>A builder, or someone who builds it for you</h2>
              <p>
                A do-it-yourself website builder is a fair choice for a simple page you will edit yourself. Hire a
                developer when the job is a shop, bookings, accounts, a member area, or an app. You would otherwise have
                to learn the tool, and the limits show up later.
              </p>
            </section>
            <section>
              <h2>What to prepare</h2>
              <p>Bring plain language, not a technical spec.</p>
              <ul className="ticks">
                {[
                  "What it is for, in one or two sentences.",
                  "Who it is for.",
                  "The pages or screens you already know you need.",
                  "Links to sites you like, if you have them.",
                  "A deadline, if you have one.",
                ].map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p>You do not choose the programming language. Hasib asks the remaining questions.</p>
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
            </section>
            <section>
              <h2>Pay through a platform, or write to him</h2>
              <p>
                Hasib is available on Fiverr, Upwork, and Toptal, so you do not have to send a bank transfer to a
                stranger before any work exists. Fiverr and Upwork hold the payment until you approve the delivery.
                Toptal engagements go through Toptal. Refunds, when a platform is in the middle, follow that
                platform&apos;s rules.
              </p>
              <p>
                You can also email {profile.email} or use WhatsApp ({profile.whatsapp.display}). A direct project is
                quoted per project after a free call, then split into milestones so you pay for finished work. This
                site does not publish a rate card.
              </p>
              <p>
                <a href={platforms.fiverr.href} target="_blank" rel="noreferrer">
                  Hire on Fiverr
                </a>
                {" · "}
                <a href={platforms.upwork.href} target="_blank" rel="noreferrer">
                  Hire on Upwork
                </a>
                {" · "}
                <a href={platforms.toptal.href} target="_blank" rel="noreferrer">
                  Toptal résumé
                </a>
                {" · "}
                <a href={`mailto:${profile.email}`}>Email</a>
                {" · "}
                <a href={profile.whatsapp.href} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </p>
            </section>
          </div>
          <aside className="cs-aside" aria-label="How to hire">
            <dl>
              <div>
                <dt>You do not need</dt>
                <dd>A programming language, a database plan, or a technical spec.</dd>
              </div>
              <div>
                <dt>Payment</dt>
                <dd>
                  Fiverr and Upwork hold the payment until you approve the delivery. Toptal engagements go through
                  Toptal. Direct work is split into milestones. No rate card is published.
                </dd>
              </div>
            </dl>
            <a className="btn btn--whatsapp" href={profile.whatsapp.href} target="_blank" rel="noreferrer">
              <PlatformIcon name="whatsapp" />
              Ask on WhatsApp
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
          id="hire-kinds"
          title="Hire by the kind of work"
          intro="These pages go into one skill each: what he actually builds, the case studies that match, and how to start."
          links={hireClusters.map((item) => ({ href: `/hire/${item.slug}`, label: item.h1 }))}
        />

        <section className="faq" aria-labelledby="hire-faq">
          <div className="container faq__grid">
            <h2 id="hire-faq">Questions people ask before hiring</h2>
            <div className="faq__list">
              {beginnerAnswers.map((item) => (
                <details key={item.slug} id={item.slug}>
                  <summary>{item.question}</summary>
                  <p>{item.direct}</p>
                  {item.details.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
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
