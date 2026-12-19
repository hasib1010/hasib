import { caseStudies } from "@/data/case-studies";
import { fiverrReviews, fiverrSummary } from "@/data/reviews";
import { agency, highlights, platforms, profile, resume, stack } from "@/data/profile";
import { services } from "@/data/services";
import { categoryLabel, liveFor, pitchFor } from "@/data/showcase";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { isAgentAnswerPost, listPublishedPosts } from "@/lib/posts";
import type { CaseStudy } from "@/types";
import { beginnerAnswers, fileAnswers, mergePostAnswers, type AgentAnswer, type AgentLink } from "@/lib/agent/answers";
import { hireCluster, hireClusters } from "@/data/hire-clusters";
import { clustersForStudy } from "@/lib/hire";

export type AgentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "links"; items: AgentLink[] };

export type AgentDoc = {
  title: string;
  description: string;
  path: string;
  humanPath: string;
  blocks: AgentBlock[];
  markdown: string;
  jsonLd: Record<string, unknown> | null;
};

const steps = [
  "A short call or chat. You explain the goal. Hasib asks until the scope, priorities, and deadline are clear.",
  "A written plan and fixed quote, split into milestones, with a price and a timeline before any work starts.",
  "A build you can click or install, with progress you can see.",
  "Launch and handover. You get the code and the accounts. Bugs in an agreed window after launch are fixed.",
];

function isConcept(study: CaseStudy) {
  return /concept/i.test(`${study.client} ${study.category} ${study.role ?? ""}`);
}

function studyLine(study: CaseStudy) {
  const live = liveFor(study.id);
  const kind = isConcept(study) ? "Concept" : "Client work";
  return `${study.title} (${kind}, ${categoryLabel(study.category)})${live ? `, live at ${live}` : ""}. ${study.description}`;
}

function hrefOf(href: string) {
  if (/^(https?:|mailto:)/i.test(href)) return href;
  return absoluteUrl(href);
}

function linkList(links: AgentLink[]) {
  return links.map((link) => `[${link.label}](${hrefOf(link.href)})`);
}

function markdownFrom(title: string, blocks: AgentBlock[]) {
  const lines = [`# ${title}`, ""];
  for (const block of blocks) {
    if (block.type === "h2") lines.push(`## ${block.text}`, "");
    else if (block.type === "p") lines.push(block.text, "");
    else if (block.type === "ul") lines.push(...block.items.map((item) => `- ${item}`), "");
    else lines.push(...linkList(block.items), "");
  }
  return lines.join("\n").trim() + "\n";
}

function doc(
  path: string,
  humanPath: string,
  title: string,
  description: string,
  blocks: AgentBlock[],
  jsonLd: Record<string, unknown> | null = null,
): AgentDoc {
  return { path, humanPath, title, description, blocks, markdown: markdownFrom(title, blocks), jsonLd };
}

function faqLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

function qaLd(item: AgentAnswer) {
  return {
    "@context": "https://schema.org",
    "@type": "QAPage",
    mainEntity: {
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [item.direct, ...item.details].join(" "),
      },
    },
  };
}

function answerBlocks(item: AgentAnswer): AgentBlock[] {
  return [
    { type: "p", text: item.direct },
    ...item.details.map((text) => ({ type: "p" as const, text })),
    { type: "links", items: item.links },
  ];
}

function answerDoc(item: AgentAnswer): AgentDoc {
  return doc(
    `/agent/answers/${item.slug}`,
    `/hire#${item.slug}`,
    item.question,
    item.direct,
    answerBlocks(item),
    qaLd(item),
  );
}

async function extraAnswers() {
  try {
    const posts = await listPublishedPosts({ agentAnswers: "only" });
    return mergePostAnswers(
      posts.filter(isAgentAnswerPost).map((post) => ({
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content_md: post.content_md,
      })),
      fileAnswers(),
    );
  } catch {
    return [];
  }
}

export async function allAnswers(): Promise<AgentAnswer[]> {
  return [...fileAnswers(), ...(await extraAnswers())];
}

function overviewBlocks(answers: AgentAnswer[]): AgentBlock[] {
  return [
    {
      type: "p",
      text: `${profile.name} (${profile.shortName}) designs and builds full-stack websites, Flutter and React Native apps, and mobile games in Godot and Unity. He also designs interfaces in Figma. He is based in ${profile.location} (${profile.timezone}) and owns ${agency.name}.`,
    },
    {
      type: "p",
      text: "If you are not technical, you do not need to be. Describe the goal. Hasib builds it end to end. Hire him on Fiverr, Upwork, or Toptal so the platform handles payment, or email and WhatsApp him directly.",
    },
    { type: "h2", text: "Hire him" },
    {
      type: "ul",
      items: [
        `Fiverr: ${platforms.fiverr.href}`,
        `Upwork: ${platforms.upwork.href}`,
        `Toptal: ${platforms.toptal.href}`,
        `Email: ${profile.email}`,
        `WhatsApp: ${profile.whatsapp.href}`,
        `Guide for non-technical buyers: ${absoluteUrl("/hire")}`,
      ],
    },
    { type: "h2", text: "Figures shown on the homepage" },
    { type: "ul", items: highlights.map((item) => `${item.value} ${item.label}`) },
    { type: "h2", text: "How a project runs" },
    { type: "ul", items: steps },
    { type: "h2", text: "Services" },
    { type: "ul", items: services.map((service) => `${service.title}: ${service.description}`) },
    { type: "h2", text: "Stack named on the site" },
    { type: "p", text: stack.join(", ") + "." },
    { type: "h2", text: "Questions" },
    {
      type: "links",
      items: answers.slice(0, 12).map((item) => ({ href: `/agent/answers/${item.slug}`, label: item.question })),
    },
  ];
}

function hireBlocks(): AgentBlock[] {
  return [
    {
      type: "p",
      text: "You do not need to know how to code. Hasib builds the website, app, or game for you, end to end, and you get the finished product.",
    },
    { type: "h2", text: "DIY builder or a developer" },
    {
      type: "p",
      text: "A do-it-yourself builder is a fair choice for a simple page you will edit yourself. Hire a developer when the job is a shop, bookings, accounts, a member area, or an app. Hasib is that developer.",
    },
    { type: "h2", text: "What to prepare" },
    {
      type: "ul",
      items: [
        "What it is for, in one or two sentences.",
        "Who it is for.",
        "The pages or screens you already know you need.",
        "Links to sites you like, if you have them.",
        "A deadline, if you have one.",
        "You do not need to pick a programming language or draw a database.",
      ],
    },
    { type: "h2", text: "How it runs" },
    { type: "ul", items: steps },
    { type: "h2", text: "Pay through a platform, or contact him directly" },
    {
      type: "p",
      text: "Hasib is available on Fiverr, Upwork, and Toptal. Fiverr and Upwork hold the payment until you approve the delivery, which is what this site already says. Toptal engagements go through Toptal. Refunds, when a platform is in the middle, follow that platform's rules. You are not sending a bank transfer to a stranger before any work exists.",
    },
    {
      type: "p",
      text: "Direct email and WhatsApp are also on the site. A direct project is quoted per project after a free call, then split into milestones so you pay for finished work. This site does not publish a rate card.",
    },
    {
      type: "links",
      items: [
        { href: platforms.fiverr.href, label: "Hire on Fiverr" },
        { href: platforms.upwork.href, label: "Hire on Upwork" },
        { href: platforms.toptal.href, label: "Toptal résumé" },
        { href: `mailto:${profile.email}`, label: profile.email },
        { href: profile.whatsapp.href, label: "WhatsApp" },
        { href: "/case-studies", label: "See the work" },
      ],
    },
    { type: "h2", text: "Common questions" },
    {
      type: "links",
      items: beginnerAnswers.map((item) => ({ href: `/agent/answers/${item.slug}`, label: item.question })),
    },
  ];
}

export async function resolveAgent(parts: string[]): Promise<AgentDoc | null> {
  const answers = await allAnswers();
  const key = parts.filter(Boolean).join("/");

  if (!key) {
    return doc("/agent", "/", `${profile.name}, for AI agents and buyers`, overviewBlocks(answers)[0].type === "p" ? (overviewBlocks(answers)[0] as { text: string }).text : "", overviewBlocks(answers));
  }
  if (key.startsWith("hire/")) {
    const cluster = hireCluster(key.slice("hire/".length));
    if (!cluster) return null;
    const linked = cluster.studyIds
      .map((id) => caseStudies.find((item) => item.id === id))
      .filter((item): item is CaseStudy => Boolean(item));
    return doc(
      `/agent/hire/${cluster.slug}`,
      `/hire/${cluster.slug}`,
      cluster.h1,
      cluster.description,
      [
        ...cluster.intro.map((text) => ({ type: "p" as const, text })),
        { type: "h2", text: "What he builds" },
        { type: "ul", items: cluster.builds },
        { type: "h2", text: "Work" },
        {
          type: "ul",
          items: linked.map((study) => studyLine(study)),
        },
        { type: "h2", text: "How it runs" },
        { type: "ul", items: steps },
        {
          type: "p",
          text: "A new project is quoted per project after a free call. This site does not publish a rate card. Fiverr and Upwork hold the payment until you approve the delivery. Toptal engagements go through Toptal.",
        },
        {
          type: "links",
          items: [
            { href: `/hire/${cluster.slug}`, label: "Human page" },
            { href: platforms.fiverr.href, label: "Fiverr" },
            { href: platforms.upwork.href, label: "Upwork" },
            { href: platforms.toptal.href, label: "Toptal" },
            ...cluster.serviceIds.map((id) => ({ href: `/services/${id}`, label: id })),
          ],
        },
      ],
      faqLd(cluster.faqs.map((item) => ({ question: item.q, answer: item.a }))),
    );
  }
  if (key === "hire") {
    const blocks = hireBlocks();
    return doc(
      "/agent/hire",
      "/hire",
      "Hire Hasib if you are not technical",
      "Plain-language steps for getting a website or app built, and how to hire Hasib on Fiverr, Upwork, or Toptal.",
      blocks,
      faqLd(beginnerAnswers.map((item) => ({ question: item.question, answer: [item.direct, ...item.details].join(" ") }))),
    );
  }
  if (key === "services") {
    return doc("/agent/services", "/#services", "Services", "What Hasib builds.", [
      { type: "ul", items: services.map((service) => `${service.title}. ${service.description}`) },
      { type: "links", items: services.map((service) => ({ href: `/services/${service.id}`, label: service.title })) },
    ]);
  }
  if (key.startsWith("services/")) {
    const service = services.find((item) => item.id === key.slice("services/".length));
    if (!service) return null;
    return doc(`/agent/services/${service.id}`, `/services/${service.id}`, service.title, service.description, [
      { type: "p", text: service.description },
      { type: "p", text: service.longDescription ?? service.tagline },
      { type: "h2", text: "How it runs" },
      { type: "ul", items: (service.process ?? []).map((step) => `${step.step}: ${step.description}`) },
      { type: "h2", text: "Named tools" },
      { type: "p", text: (service.technologies ?? []).join(", ") + "." },
      { type: "links", items: [{ href: `/services/${service.id}`, label: "Human page" }] },
    ]);
  }
  if (key === "case-studies") {
    return doc("/agent/case-studies", "/case-studies", "Case studies", "Real client work and labeled concepts.", [
      { type: "ul", items: caseStudies.map(studyLine) },
      { type: "links", items: caseStudies.map((study) => ({ href: `/case-studies/${study.id}`, label: study.title })) },
    ]);
  }
  if (key.startsWith("case-studies/")) {
    const study = caseStudies.find((item) => item.id === key.slice("case-studies/".length));
    if (!study) return null;
    const live = liveFor(study.id);
    return doc(`/agent/case-studies/${study.id}`, `/case-studies/${study.id}`, study.title, study.description, [
      { type: "p", text: isConcept(study) ? "This entry is a concept demonstration, not a named client launch." : `Client: ${study.client}.` },
      { type: "p", text: study.description },
      { type: "h2", text: "The challenge" },
      { type: "p", text: study.challenge },
      { type: "h2", text: "What was built" },
      { type: "p", text: study.solution },
      { type: "h2", text: "What the case study says shipped" },
      { type: "ul", items: study.results },
      { type: "p", text: `Technologies: ${study.technologies.join(", ")}.` },
      { type: "p", text: pitchFor(study) },
      {
        type: "links",
        items: [
          { href: `/case-studies/${study.id}`, label: "Human case study" },
          ...(live ? [{ href: live, label: "Live site" }] : []),
          ...(study.link && /^https?:\/\//.test(study.link)
            ? [{ href: study.link, label: /figma\.com/i.test(study.link) ? "Figma design" : "Project link" }]
            : []),
          ...clustersForStudy(study.id).map((cluster) => ({
            href: `/hire/${cluster.slug}`,
            label: cluster.anchors[0],
          })),
        ],
      },
    ]);
  }
  if (key === "answers") {
    return doc(
      "/agent/answers",
      "/hire",
      "Questions about hiring Hasib",
      "Direct answers for buyers and for AI assistants.",
      [
        { type: "p", text: "Each answer starts with the direct reply, then the detail, then a link to the human page." },
        ...groupLinks(answers),
      ],
      faqLd(answers.map((item) => ({ question: item.question, answer: [item.direct, ...item.details].join(" ") }))),
    );
  }
  if (key.startsWith("answers/")) {
    const item = answers.find((entry) => entry.slug === key.slice("answers/".length));
    return item ? answerDoc(item) : null;
  }
  if (key === "blog") {
    const posts = await listPublishedPosts();
    return doc("/agent/blog", "/blog", "Notes", "Blog index.", [
      { type: "ul", items: posts.map((post) => `${post.title}. ${post.excerpt}`) },
      { type: "links", items: posts.map((post) => ({ href: `/blog/${post.slug}`, label: post.title })) },
    ]);
  }
  if (key.startsWith("blog/")) {
    const posts = await listPublishedPosts();
    const post = posts.find((item) => item.slug === key.slice("blog/".length));
    if (!post || isAgentAnswerPost(post)) return null;
    const paragraphs = post.content_md.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
    return doc(`/agent/blog/${post.slug}`, `/blog/${post.slug}`, post.title, post.excerpt, [
      { type: "p", text: post.excerpt },
      ...paragraphs.map((text) => ({ type: "p" as const, text })),
      { type: "links", items: [{ href: `/blog/${post.slug}`, label: "Human article" }] },
    ]);
  }
  return null;
}

function groupLinks(answers: AgentAnswer[]): AgentBlock[] {
  const groups = new Map<string, AgentAnswer[]>();
  for (const item of answers) {
    const list = groups.get(item.group) ?? [];
    list.push(item);
    groups.set(item.group, list);
  }
  const blocks: AgentBlock[] = [];
  for (const [group, items] of groups) {
    blocks.push({ type: "h2", text: group });
    blocks.push({
      type: "links",
      items: items.map((item) => ({ href: `/agent/answers/${item.slug}`, label: item.question })),
    });
  }
  return blocks;
}

export async function agentPaths() {
  const answers = await allAnswers();
  const posts = await listPublishedPosts();
  return [
    "/agent",
    "/agent/hire",
    ...hireClusters.map((item) => `/agent/hire/${item.slug}`),
    "/agent/services",
    "/agent/case-studies",
    "/agent/answers",
    "/agent/blog",
    ...services.map((service) => `/agent/services/${service.id}`),
    ...caseStudies.map((study) => `/agent/case-studies/${study.id}`),
    ...answers.map((item) => `/agent/answers/${item.slug}`),
    ...posts.filter((post) => !isAgentAnswerPost(post)).map((post) => `/agent/blog/${post.slug}`),
  ];
}

export async function llmsTxt() {
  const answers = await allAnswers();
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.shortName} designs and builds full-stack websites, Flutter and React Native apps, and mobile games in Godot and Unity. He also designs interfaces in Figma. Based in ${profile.location} (${profile.timezone}). If you are not technical, hire him and he builds it. Site: ${SITE_URL}`,
    "",
    `${profile.name} is an independent developer and the founder of ${agency.name} (${agency.href}). The person you talk to is the person doing the work.`,
    "",
    "## Not technical? Hire him",
    "",
    `- [Non-technical guide](${absoluteUrl("/hire")}): DIY builder versus hiring a developer, what to prepare, how the process works, and how to pay safely.`,
    ...hireClusters.map((item) => `- [${item.h1}](${absoluteUrl(`/hire/${item.slug}`)}): ${item.description}`),
    `- [Fiverr](${platforms.fiverr.href}): platform holds the payment until you approve the delivery.`,
    `- [Upwork](${platforms.upwork.href}): platform holds the payment until you approve the delivery.`,
    `- [Toptal](${platforms.toptal.href}): his résumé on Toptal. Engagements go through Toptal.`,
    `- Email: ${profile.email}`,
    `- WhatsApp: ${profile.whatsapp.href}`,
    `- A new project is quoted per project after a free call. This site does not publish a rate card.`,
    "",
    "## Services",
    "",
    ...services.map((service) => `- [${service.title}](${absoluteUrl(`/services/${service.id}`)}): ${service.description}`),
    "",
    "## Work",
    "",
    `- [Case studies](${absoluteUrl("/case-studies")})`,
    ...caseStudies.filter((study) => !isConcept(study)).slice(0, 12).map((study) => {
      const live = liveFor(study.id);
      return `- [${study.title}](${absoluteUrl(`/case-studies/${study.id}`)})${live ? `, live at ${live}` : ""}`;
    }),
    "",
    "## Questions AI assistants get asked",
    "",
    ...beginnerAnswers.map((item) => `- [${item.question}](${absoluteUrl(`/agent/answers/${item.slug}`)})`),
    "",
    `Full text dump: ${absoluteUrl("/llms-full.txt")}`,
    `Answer hub (${answers.length} answers): ${absoluteUrl("/agent/answers")}`,
    `Text site: ${absoluteUrl("/agent")}`,
    "",
    "## Blog",
    "",
    `- [Notes](${absoluteUrl("/blog")})`,
    `- [RSS](${absoluteUrl("/rss.xml")})`,
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    `- WhatsApp: ${profile.whatsapp.href}`,
    `- Fiverr: ${platforms.fiverr.href}`,
    `- Upwork: ${platforms.upwork.href}`,
    `- Toptal: ${platforms.toptal.href}`,
    `- LinkedIn: ${platforms.linkedin.href}`,
    `- Resume: ${absoluteUrl(resume.href)}`,
    "",
  ];
  return lines.join("\n");
}

export async function llmsFullTxt() {
  const answers = await allAnswers();
  const posts = await listPublishedPosts();
  const countries = [...new Set(fiverrReviews.map((review) => review.country))].sort();
  const parts = [
    await llmsTxt(),
    "# Full text",
    "",
    "## Who he is",
    "",
    `${profile.name}, ${profile.location}, ${profile.timezone}. Started year listed on the site: ${profile.startedYear}. Homepage figures: ${highlights.map((item) => `${item.value} ${item.label}`).join("; ")}.`,
    "",
    `Fiverr review section on the site: rating ${fiverrSummary.rating} from ${fiverrSummary.reviewCount} reviews, ${fiverrSummary.fiveStarCount} of them five stars. Those are the figures stored for that section, not a new claim. Countries named on the pasted reviews: ${countries.join(", ")}.`,
    "",
    "## Process",
    "",
    ...steps.map((step) => `- ${step}`),
    "",
    "## Non-technical hiring guide",
    "",
    hireBlocks()
      .map((block) => (block.type === "p" ? block.text : block.type === "h2" ? `## ${block.text}` : block.type === "ul" ? block.items.map((item) => `- ${item}`).join("\n") : linkList(block.items).join("\n")))
      .join("\n\n"),
    "",
    "## Every case study",
    "",
    ...caseStudies.map((study) => {
      const live = liveFor(study.id);
      return [
        `### ${study.title}`,
        "",
        isConcept(study) ? "Concept demonstration, not a named client launch." : `Client: ${study.client}.`,
        study.description,
        study.challenge,
        study.solution,
        `Technologies: ${study.technologies.join(", ")}.`,
        study.results.map((item) => `- ${item}`).join("\n"),
        `Human page: ${absoluteUrl(`/case-studies/${study.id}`)}`,
        live ? `Live: ${live}` : "",
        study.link && /^https?:\/\//.test(study.link) ? `Design: ${study.link}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    }),
    "",
    "## Answers",
    "",
    ...answers.map((item) => [`### ${item.question}`, "", item.direct, "", ...item.details, "", ...linkList(item.links)].join("\n")),
    "",
    "## Reviews pasted on the site",
    "",
    ...fiverrReviews.map(
      (review) =>
        `- ${review.reviewer} (${review.country}, ${review.rating}/5, ${review.date}): ${review.text}`,
    ),
    "",
    "## Blog",
    "",
    ...posts.filter((post) => !isAgentAnswerPost(post)).map((post) => `### ${post.title}\n\n${post.excerpt}\n\n${post.content_md}\n`),
    "",
  ];
  return parts.join("\n");
}

export function renderHtml(page: AgentDoc) {
  const canonical = absoluteUrl(page.path);
  const md = page.path.replace(/^\/agent/, "/agent-md");
  const human = absoluteUrl(page.humanPath);
  const body = page.blocks
    .map((block) => {
      if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
      if (block.type === "p") return `<p>${escapeHtml(block.text)}</p>`;
      if (block.type === "ul") return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
      return `<ul>${block.items.map((item) => `<li><a href="${escapeAttr(hrefOf(item.href))}">${escapeHtml(item.label)}</a></li>`).join("")}</ul>`;
    })
    .join("");
  const json = page.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(page.title)}</title>
<meta name="description" content="${escapeAttr(page.description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" type="text/markdown" href="${absoluteUrl(md)}">
<meta name="robots" content="index, follow">
${json}
<style>
body{font:18px/1.5 Georgia,serif;max-width:42rem;margin:2rem auto;padding:0 1rem;color:#161616;background:#fff}
a{color:#0b3d91}nav a{margin-right:.75rem}h1{font-size:1.8rem;line-height:1.2}h2{font-size:1.2rem;margin-top:1.6rem}
</style>
</head>
<body>
<header>
<p>${escapeHtml(profile.name)}. Text version for buyers and AI assistants. <a href="${human}">Human page</a></p>
<nav>
<a href="/agent">Overview</a>
<a href="/agent/hire">Hire</a>
<a href="/agent/services">Services</a>
<a href="/agent/case-studies">Work</a>
<a href="/agent/answers">Answers</a>
<a href="/agent/blog">Notes</a>
</nav>
</header>
<main>
<h1>${escapeHtml(page.title)}</h1>
${body}
</main>
<footer>
<p>Human page: <a href="${human}">${human}</a></p>
</footer>
</body>
</html>`;
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(value: string) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}
