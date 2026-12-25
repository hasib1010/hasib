import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Download,
  Handshake,
  ShoppingBag,
  Smartphone,
  Wrench,
} from "lucide-react";
import ContactBlock from "@/components/ContactBlock";
import CountUp from "@/components/CountUp";
import DeferredVisuals from "@/components/DeferredVisuals";
import ClientReviews from "@/components/ClientReviews";
import HeroWall from "@/components/HeroWall";
import OrderInsights from "@/components/OrderInsights";
import PlatformIcon from "@/components/PlatformIcon";
import ReviewStrip from "@/components/ReviewStrip";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SkillGrid from "@/components/SkillGrid";
import WorkIndex from "@/components/WorkIndex";
import { designConcepts } from "@/data/designs";
import { outcomeFor } from "@/data/outcomes";
import { agency, highlights, platforms, profile, resume } from "@/data/profile";
import { getProjects, getTestimonials } from "@/lib/content";
import { homeJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { categoryLabel, fullPageFor, groupFor, nameFor, portfolioFrom, stageFor, workFrame } from "@/data/showcase";

const DesignGallery = dynamic(() => import("@/components/DesignGallery"));
const TechMarquee = dynamic(() => import("@/components/TechMarquee"));

export const metadata: Metadata = pageMetadata("/");
export const revalidate = 60;

const help = [
  {
    title: "Bookings and appointments",
    copy: "Customers pick a time, a repair, or a session and confirm it online, including evenings and weekends, instead of waiting on a phone call.",
    points: ["Repair and workshop booking", "Session booking", "Status the customer can check"],
    href: "/case-studies/pena-holland",
    icon: CalendarCheck,
  },
  {
    title: "Online sales",
    copy: "A shop, an auction, or a digital product with a checkout the customer can finish on a phone. Orders land where your team can fulfil them.",
    points: ["Shops and catalogues", "Auctions", "Digital products such as travel eSIMs"],
    href: "/case-studies/fliday-esim",
    icon: ShoppingBag,
  },
  {
    title: "Less admin, clearer operations",
    copy: "Dashboards, order lists, exam attempts, stock, and client status panels, so the team is not chasing work across chats and spreadsheets.",
    points: ["Admin your staff can run", "Order and attempt tracking", "Handover of the accounts"],
    href: "/case-studies/lso-bar-exam-platform",
    icon: ClipboardList,
  },
  {
    title: "Apps customers keep on a phone",
    copy: "A mobile app or a phone-first site when the job happens away from a desk: booking, ordering, or checking in.",
    points: ["iOS and Android", "Built around one customer task", "Preview you can install"],
    href: "/services/mobile-apps",
    icon: Smartphone,
  },
  {
    title: "A site the business can edit",
    copy: "WordPress, Squarespace, or Webflow when your team needs to change pages, offers, or posts without waiting on a developer.",
    points: ["WordPress", "Squarespace", "Webflow"],
    href: "/case-studies?group=CMS",
    icon: Wrench,
  },
  {
    title: "A clearer way to be found",
    copy: "Directories, service sites, and quote forms so a customer can understand the offer and enquire, including from local search.",
    points: ["Service and quote sites", "Directories", "Local enquiry paths"],
    href: "/case-studies/pulse-with-care",
    icon: ArrowUpRight,
  },
];

const steps = [
  {
    title: "A short call or chat",
    copy: "You explain the business goal: more bookings, more orders, less admin, or a new way to sell. I ask until the scope and deadline are clear.",
  },
  {
    title: "Written plan and fixed quote",
    copy: "You get the scope in writing, split into milestones, with a price and timeline before any work starts.",
  },
  {
    title: "Build in the open",
    copy: "A preview you can click or install, with progress updates so nothing is a surprise.",
  },
  {
    title: "Launch and handover",
    copy: "I ship it, test on real devices, hand over the code and accounts, and fix what comes up after launch.",
  },
];

const faqs = [
  {
    q: "I run a business. What do you actually deliver?",
    a: "Work that helps the business take bookings, sell online, cut manual admin, or give customers an app. The case studies show the client's problem, what was built, and how it helps them operate. Programming languages are my job, not yours.",
  },
  {
    q: "Do you build mobile apps?",
    a: "Yes. When customers need the service on a phone, I design and build the app, and the website or admin behind it when the project needs that too.",
  },
  {
    q: "How do payments work?",
    a: "A project is quoted after a free call. Larger work is split into milestones so you pay for finished work. This site does not publish a rate card. Email or WhatsApp is enough to start.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The repository, hosting and third-party accounts are set up in your name or transferred to you at handover.",
  },
  {
    q: "Can you work on my existing project?",
    a: "Yes. A lot of my work is taking over a site or tool built by someone else. I start with a short review and tell you honestly what is worth keeping.",
  },
  {
    q: "What happens after launch?",
    a: "Bugs found after launch are fixed at no cost for an agreed period. After that, I offer monthly maintenance or you can hire me per task.",
  },
  {
    q: "We're in a different time zone. Is that a problem?",
    a: `I'm in ${profile.location} (${profile.timezone}) and keep a few hours of overlap with US, UK and European working days for calls and quick replies.`,
  },
  {
    q: "I'm not technical. How do I get a website built?",
    a: "You do not need to learn to code. Describe what the business needs and I build it. The plain-language guide is at https://hasibventure.com/hire.",
  },
  {
    q: "Who can build my website or app for me?",
    a: "I can. I build the website, the customer app, or the internal tool, end to end. Email or WhatsApp is the way to start. The guide is at https://hasibventure.com/hire.",
  },
  {
    q: "How do I start, and how do I pay?",
    a: "Book a call or send the project by email or WhatsApp. I reply with questions, a rough plan, and an estimate. Direct work is quoted per project, then split into milestones. This site does not publish a rate card.",
  },
];

const heroLines = [
  { text: "More bookings.", em: false },
  { text: "More orders.", em: true },
  { text: "Less busywork.", em: false },
];

export default async function Home() {
  const studies = await getProjects();
  const ordered = portfolioFrom(studies);
  const workItems = ordered.map((study) => ({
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
  const quotes = await getTestimonials();
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <DeferredVisuals />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader tone="dark" />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title" data-glow>
          <HeroWall studies={studies} />
          <span className="glow" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__copy">
              <div className="hero__who">
                <Image
                  src={profile.portrait}
                  alt={`${profile.name}, builds websites, shops and apps for business owners`}
                  width={52}
                  height={52}
                  priority
                  unoptimized
                />
                <p>
                  <strong>{profile.name}</strong>
                  <span>
                    <i className="status-dot" aria-hidden="true" />
                    Available for new projects
                  </span>
                </p>
              </div>

              <ul className="hero__kicker">
                <li>Bookings</li>
                <li>Online sales</li>
                <li>Less admin</li>
                <li>Customer apps</li>
              </ul>

              <h1 id="hero-title" className="hero__title">
                {heroLines.map((line, index) => (
                  <span className="hero__line" key={line.text}>
                    <span
                      className={line.em ? "hero__em" : undefined}
                      style={{ animationDelay: `${120 + index * 110}ms` }}
                    >
                      {line.text}
                      {index < heroLines.length - 1 ? " " : ""}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="hero__lede">
                I help business owners take bookings and payments online, sell
                without extra staff hours, and replace phone-and-spreadsheet
                work with tools the team can run. I&apos;m Hasib, in{" "}
                {profile.location}. You talk to me directly. I also run{" "}
                {agency.name}.
              </p>

              <div className="hero__actions">
                <a
                  className="btn btn--light btn--lg"
                  href={profile.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Book a call
                  <ArrowRight aria-hidden="true" />
                </a>
                <a className="btn btn--outline btn--lg" href="#contact">
                  Send your project
                </a>
                <a className="btn btn--outline btn--lg" href="#work">
                  See client work
                </a>
              </div>

              <div className="verify">
                <p>Available on</p>
                <ul>
                  {(Object.keys(platforms) as Array<keyof typeof platforms>).map((key) => (
                    <li key={key}>
                      <a
                        href={platforms[key].href}
                        target="_blank"
                        rel="noreferrer"
                        className={`verify__chip verify__chip--${key}`}
                      >
                        <PlatformIcon name={key} />
                        {platforms[key].name}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#contact" className="verify__chip verify__chip--direct">
                      <Handshake aria-hidden="true" />
                      Direct Collaboration
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <dl className="highlights">
              {highlights.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    <CountUp value={item.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ReviewStrip />

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="container">
            <header className="section-head">
              <h2 id="work-title">What I did for other businesses</h2>
              <p>
                Each project starts with the client&apos;s problem and ends with
                what the business can now do: take a booking, sell online, or
                run the work without extra chasing. Open a case for the story.
              </p>
            </header>
            <WorkIndex items={workItems} limit={9} viewAllBase="/case-studies" />
          </div>
        </section>

        <section className="help" id="help" aria-labelledby="help-title">
          <div className="container">
            <header className="section-head">
              <h2 id="help-title">How I help your business</h2>
              <p>
                Owners hire me for a result: more bookings, more orders, faster
                operations, or fewer hours lost to admin. These are the jobs
                that usually sit behind that.
              </p>
            </header>
            <ul className="service-list">
              {help.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="service" data-glow>
                    <span className="service__icon">
                      <item.icon aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                    <ul className="service__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ArrowUpRight className="service__arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ClientReviews />

        <OrderInsights />

        {quotes.source === "database" ? (
          <section className="container" aria-labelledby="quotes-title" style={{ paddingBottom: "var(--section)" }}>
            <header className="section-head">
              <h2 id="quotes-title">What clients say</h2>
            </header>
            <ul className="quotes">
              {quotes.items.map((item) => (
                <li key={item.id}>
                  <figure>
                    <blockquote>{item.quote}</blockquote>
                    <figcaption>
                      <strong>{item.author}</strong>
                      {item.role || item.company ? (
                        <span>
                          {" "}
                          · {[item.role, item.company].filter(Boolean).join(", ")}
                        </span>
                      ) : null}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="process" aria-labelledby="process-title">
          <div className="container">
            <header className="section-head">
              <h2 id="process-title">How a project runs</h2>
              <p>The same four steps whether the job is a booking site, a shop, or an internal tool.</p>
            </header>
            <ol className="steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="steps__n">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="container about__grid">
            <div className="about__photo">
              <Image
                src={profile.avatar}
                alt={`${profile.name} in Bangladesh`}
                fill
                unoptimized
                sizes="(max-width: 900px) 60vw, 320px"
              />
            </div>
            <div className="about__copy">
              <h2 id="about-title">You work with me directly.</h2>
              <p>
                I&apos;m {profile.name}. I go by Hasib. I&apos;m an independent
                developer and designer in {profile.location}, building for
                businesses since {profile.startedYear}. For larger work I do it
                through{" "}
                <a href={agency.href} target="_blank" rel="noreferrer">
                  {agency.name}
                </a>
                , the software agency I own.
              </p>
              <p>
                The person you talk to is the person doing the work. I&apos;ll
                say when a simpler version is the better one, and I&apos;ll
                write the scope down before anything starts. You do not need to
                pick a programming language.
              </p>
              <div className="about__actions">
                <a className="btn btn--primary" href={profile.whatsapp.href} target="_blank" rel="noreferrer">
                  Book a call
                  <ArrowRight aria-hidden="true" />
                </a>
                <a className="btn btn--ghost" href={resume.href} download={resume.fileName}>
                  <Download aria-hidden="true" />
                  Download resume
                </a>
                <a className="btn btn--ghost" href={agency.href} target="_blank" rel="noreferrer">
                  {agency.name}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <dl className="facts">
                <div>
                  <dt>Based in</dt>
                  <dd>
                    {profile.location} ({profile.timezone})
                  </dd>
                </div>
                <div>
                  <dt>Works with</dt>
                  <dd>Business owners worldwide, remotely</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>English, Bangla</dd>
                </div>
                <div>
                  <dt>LinkedIn</dt>
                  <dd>
                    <a href={platforms.linkedin.href} target="_blank" rel="noreferrer">
                      coder-hasib
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="skills skills--compact" id="how-i-work" aria-labelledby="skills-title">
          <div className="container">
            <header className="section-head">
              <h2 id="skills-title">How I work, if you want the tools</h2>
              <p>
                Most owners never need this list. It is here for a technical
                partner who asks what the product is built with. WordPress,
                Squarespace and Webflow sit under CMS. Shopify sits with
                e-commerce.
              </p>
            </header>
            <SkillGrid />
            <div className="stack">
              <p>Tools I use</p>
              <TechMarquee />
            </div>
          </div>
        </section>

        <section className="designs" id="design" aria-labelledby="design-title">
          <div className="container">
            <header className="section-head">
              <h2 id="design-title">Interface design</h2>
              <p>
                Screens drawn so a customer can finish the task. The gallery
                below uses invented brands. Client work is in the case studies.
              </p>
            </header>
            <DesignGallery items={designConcepts} />
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="container">
            <header className="section-head">
              <h2 id="services-title">Ways we can start</h2>
              <p>
                If you already know the kind of project, these pages go into
                the detail. If you only know the business problem, book a call.
              </p>
            </header>
            <p className="services__also">
              <Link href="/services/web-development">Websites and web apps</Link>
              {" · "}
              <Link href="/services/ecommerce">Online sales</Link>
              {" · "}
              <Link href="/services/mobile-apps">Mobile apps</Link>
              {" · "}
              <Link href="/services/ui-ux-design">Interface design</Link>
              {" · "}
              <Link href="/services/website-maintenance">Fixes and maintenance</Link>
              {" · "}
              <Link href="/hire">Guide if you are not technical</Link>
            </p>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <h2 id="faq-title">Questions owners usually ask</h2>
            <div className="faq__list">
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactBlock
          title="Tell me what the business needs."
          copy="Send a short note about bookings, sales, admin, or an app, where it stands, and when you want it live. I reply within a day with questions, a rough plan and an estimate."
        />
      </main>

      <SiteFooter />
    </>
  );
}
