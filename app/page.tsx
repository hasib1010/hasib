import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Gamepad2,
  Globe,
  Palette,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { SiWordpress } from "react-icons/si";
import ContactBlock from "@/components/ContactBlock";
import CountUp from "@/components/CountUp";
import DeferredVisuals from "@/components/DeferredVisuals";
import FiverrReviews from "@/components/FiverrReviews";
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
import { agency, highlights, platforms, profile, resume, type PlatformKey } from "@/data/profile";
import { getProjects, getServices, getTestimonials } from "@/lib/content";
import { homeJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { categoryLabel, fullPageFor, groupFor, nameFor, portfolioFrom, stageFor, workFrame } from "@/data/showcase";

const DesignGallery = dynamic(() => import("@/components/DesignGallery"));
const TechMarquee = dynamic(() => import("@/components/TechMarquee"));

export const metadata: Metadata = pageMetadata("/");
export const revalidate = 60;

const services = [
  {
    title: "Web Apps",
    copy: "Websites and web apps with accounts, payments and an admin side. Next.js and React on the front, a real backend behind them.",
    points: ["Next.js & React", "Auth, roles & payments", "Admin dashboards"],
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "CMS",
    copy: "WordPress, Squarespace, and Webflow sites a business can edit, including custom themes, Elementor and Divi builds, WooCommerce shops, and headless WordPress when the content team needs it.",
    points: ["WordPress", "Squarespace", "Webflow"],
    href: "/case-studies?group=CMS",
    icon: SiWordpress,
  },
  {
    title: "Mobile Apps",
    copy: "Cross-platform apps in Flutter and React Native, designed for a phone and built through to an installable preview.",
    points: ["Flutter", "React Native", "iOS & Android"],
    href: "/services/mobile-apps",
    icon: Smartphone,
  },
  {
    title: "E-commerce",
    copy: "Stores, auctions and marketplaces with checkout, inventory and orders that arrive where they should.",
    points: ["Stripe checkout", "Product catalogues", "Orders & invoicing"],
    href: "/services/ecommerce",
    icon: ShoppingBag,
  },
  {
    title: "Backend/API",
    copy: "NestJS, Node, Python and Java APIs, plus the databases behind them.",
    points: ["NestJS, Node, Python, Java", "PostgreSQL & MongoDB", "Third-party APIs"],
    href: "/services/backend-development",
    icon: Code2,
  },
  {
    title: "Game Dev",
    copy: "Arcade and casual mobile games. Godot with GDScript, or Unity with C#, including the Android game Gulpy.",
    points: ["Godot & GDScript", "Unity & C#", "Android builds"],
    href: "/services/game-development",
    icon: Gamepad2,
  },
  {
    title: "UI/UX",
    copy: "Figma interfaces for sites, apps and marketing pages. The concept gallery below is invented brands, drawn to be buildable.",
    points: ["Figma", "Desktop & mobile", "Ready to develop"],
    href: "/services/ui-ux-design",
    icon: Palette,
  },
];

const steps = [
  {
    title: "A short call or chat",
    copy: "You explain the goal. I ask questions until the scope, priorities and deadline are clear to both of us.",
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
    q: "Do you build mobile apps and games?",
    a: "Yes. Mobile apps in Flutter and React Native, and mobile games in Godot with GDScript or Unity with C#, alongside the web work.",
  },
  {
    q: "How do payments work?",
    a: "Through Fiverr or Upwork if you prefer. They hold the payment until you approve the delivery. For direct contracts, larger projects are split into milestones so you only pay for finished work.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The repository, hosting and third-party accounts are set up in your name or transferred to you at handover.",
  },
  {
    q: "Can you work on my existing project?",
    a: "Yes. A lot of my work is taking over codebases built by someone else. I start with a short review and tell you honestly what's worth keeping.",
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
    a: "You do not need to learn to code. Describe what the business needs and Hasib builds it. The plain-language guide is at https://hasibventure.com/hire.",
  },
  {
    q: "Who can build my website or app for me?",
    a: "Hasib can. He builds the website, the Flutter or React Native app, or the game, end to end. Hire him on Fiverr, Upwork, or Toptal, or email him. The guide is at https://hasibventure.com/hire.",
  },
  {
    q: "Is it safe to hire a freelance developer online, and how do I pay?",
    a: "Hire Hasib on Fiverr or Upwork and the platform holds the payment until you approve the delivery. Toptal engagements go through Toptal. A direct project is quoted per project after a free call, then split into milestones. This site does not publish a rate card.",
  },
];

const heroLines = [
  { text: "Web, mobile", em: false },
  { text: "and games.", em: true },
  { text: "Designed and built.", em: false },
];

export default async function Home() {
  const studies = await getProjects();
  const ordered = portfolioFrom(studies);
  const workItems = ordered.map((study) => ({
    id: study.id,
    client: nameFor(study),
    category: categoryLabel(study.category),
    image: study.layout === "game" ? (study.gallery?.[0] ?? study.image) : study.image,
    group: groupFor(study),
    frame: workFrame(study),
    stage: stageFor(study.id),
    fullPage: fullPageFor(study.id),
  }));
  const catalog = await getServices();
  const quotes = await getTestimonials();
  const cards = services.map((service) => {
    const id = service.href.split("/").pop();
    const remote = catalog.find((item) => item.id === id);
    return remote ? { ...service, copy: remote.description } : service;
  });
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
                  alt={`${profile.name}, web, mobile and game developer`}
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
                <li>Web</li>
                <li>Mobile apps</li>
                <li>Games</li>
                <li>UI/UX</li>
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
                I&apos;m Hasib, a full-stack developer and UI/UX designer in{" "}
                {profile.location}. I ship websites and web apps, Flutter and
                React Native apps, and mobile games in Godot and Unity. I also
                run {agency.name}.
              </p>

              <div className="hero__actions">
                <a className="btn btn--light btn--lg" href="#work">
                  See my work
                  <ArrowRight aria-hidden="true" />
                </a>
                <a className="btn btn--outline btn--lg" href={resume.href} download={resume.fileName}>
                  <Download aria-hidden="true" />
                  Download resume
                </a>
                <a
                  className="btn btn--whatsapp btn--lg"
                  href={profile.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PlatformIcon name="whatsapp" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="verify">
                <p>Verify me on</p>
                <ul>
                  {(Object.keys(platforms) as PlatformKey[]).map((key) => (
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
              <h2 id="work-title">Selected work</h2>
              <p>
                A few projects from each kind of work. The full set, with the
                same categories, is on the case studies page.
              </p>
            </header>
            <WorkIndex items={workItems} limit={9} viewAllBase="/case-studies" />
          </div>
        </section>

        <FiverrReviews />

        <OrderInsights />

        <section className="skills" aria-labelledby="skills-title">
          <div className="container">
            <header className="section-head">
              <h2 id="skills-title">Web apps, mobile, games and the interface.</h2>
              <p>
                The same categories as the project filters: web apps, CMS,
                mobile apps, e-commerce, backend APIs, game dev and UI/UX.
              </p>
            </header>
            <SkillGrid />
          </div>
        </section>

        <section className="designs" id="design" aria-labelledby="design-title">
          <div className="container">
            <header className="section-head">
              <h2 id="design-title">UI/UX design</h2>
              <p>
                Website concepts from Figma. The brands are invented. The boards
                show type, grid and how the same page works on a phone.
              </p>
            </header>
            <DesignGallery items={designConcepts} />
          </div>
        </section>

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

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="container">
            <header className="section-head">
              <h2 id="services-title">What I can build for you</h2>
              <p>
                Web apps, CMS, mobile apps, e-commerce, backend APIs,
                game dev and UI/UX. One person from the first screen to launch.
              </p>
            </header>
            <ul className="service-list">
              {cards.map((service) => (
                <li key={service.title}>
                  <Link href={service.href} className="service" data-glow>
                    <span className="service__icon">
                      <service.icon aria-hidden="true" />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <ul className="service__points">
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ArrowUpRight className="service__arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="services__also">
              Also:{" "}
              <Link href="/services/frontend-development">frontend development</Link>
              {" and "}
              <Link href="/services/website-maintenance">fixes, speed and maintenance</Link>.
            </p>
            <div className="stack">
              <p>Tools I use</p>
              <TechMarquee />
            </div>
          </div>
        </section>

        <section className="process" aria-labelledby="process-title">
          <div className="container">
            <header className="section-head">
              <h2 id="process-title">How a project runs</h2>
              <p>The same four steps for a website, an app or a game.</p>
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
                developer and designer in {profile.location}, building for the
                web since {profile.startedYear}. I also design and ship mobile
                apps and games. For larger work I do it through{" "}
                <a href={agency.href} target="_blank" rel="noreferrer">
                  {agency.name}
                </a>
                , the software agency I own.
              </p>
              <p>
                The person you talk to is the person doing the work. I&apos;ll
                say when a simpler version is the better one, and I&apos;ll
                write the scope down before anything starts.
              </p>
              <div className="about__actions">
                <a className="btn btn--primary" href={resume.href} download={resume.fileName}>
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
                  <dd>Clients worldwide, remotely</dd>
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

        <section className="faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <h2 id="faq-title">Questions clients usually ask</h2>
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

        <ContactBlock />
      </main>

      <SiteFooter />
    </>
  );
}
