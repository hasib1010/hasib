import type { Post } from "@/lib/posts";

// Shown only while Postgres has no published posts, so the blog is not blank
// before the first API publish. Real rows replace these entirely.
export const samplePosts: Post[] = [
  {
    id: "sample-how-a-project-runs",
    slug: "how-a-project-runs",
    title: "How I take a project from a message to a launch",
    excerpt:
      "The same four steps for a website, an app, or a game: a short conversation, a written plan, a preview you can click, and a handover that includes the accounts.",
    content_md: `A project starts as a message. Someone has a site that no longer fits, an app they want on both stores, or a game that exists as a sketch. I ask until the scope, the people who will use it, and the date are clear to both of us.

Then I write it down. The plan is split into milestones, with a price and a timeline, before any build starts. Larger jobs are paid in those milestones, so you are paying for finished work rather than a promise. Fiverr and Upwork can hold the payment if you would rather use them.

The build happens in the open. You get a preview you can click, or an installable build on a phone. I send progress as the work moves, so the first time you see the product is not the day it launches.

Launch is the handover, not the end of the conversation. The repository, hosting, and third-party accounts are in your name or transferred to you. Bugs that show up in the agreed window after launch are fixed. After that, monthly maintenance is available, or you can hire me per task.

I work from Bangladesh, on GMT+6, and keep overlap with US, UK, and European hours for calls. The person you talk to is the person doing the work.

If you already know the kind of job, the [full-stack hiring page](/hire/full-stack-developer) and the [notes on maintenance](/hire/website-maintenance) are the short versions. The [non-technical guide](/hire) is the longer one.`,
    cover_image_url: null,
    image_alt: null,
    tags: ["process", "freelance"],
    category: "Notes",
    meta_title: "How a project runs with Hasib",
    meta_description:
      "How Md Hasibul Hasan scopes, prices, builds, and hands over a website, app, or game.",
    status: "published",
    published_at: "2026-11-02T00:00:00.000Z",
    updated_at: "2026-11-02T00:00:00.000Z",
  },
  {
    id: "sample-stack",
    slug: "the-stack-i-reach-for",
    title: "The stack I reach for",
    excerpt:
      "Next.js and React for the web, Node or Django behind it, Flutter or React Native on phones, and Godot or Unity when the product is a game.",
    content_md: `I pick the tool for the job, then stay with it for the whole project so one person is accountable for how the pieces fit.

For websites and web apps I use Next.js, React, and TypeScript. The data usually lives in PostgreSQL. Payments go through Stripe. If the product needs an admin, I build that too, so the team can manage content and users without waiting on me.

Mobile apps are Flutter or React Native, one codebase for iOS and Android, designed for a phone rather than a shrunk website. When the app needs an API, I build that in the same project.

Games are Godot with GDScript, or Unity with C#. Gulpy, the Android hole-and-swallow game, is the one I published. Short rounds, a readable UI, and a build you can install.

WordPress is in the mix when a business wants Elementor and a site they can edit themselves. Amazonia Roofing is a live example.

I design the screens in Figma when the interface needs to be settled before the build. The concept boards on this site are invented brands. The client work is labeled as client work.

The matching hiring pages are [Next.js](/hire/nextjs-developer), [Flutter](/hire/flutter-developer), [React Native](/hire/react-native-developer), [WordPress](/hire/wordpress-developer), [games](/hire/game-developer), and [interface design](/hire/ui-ux-designer).`,
    cover_image_url: null,
    image_alt: null,
    tags: ["nextjs", "flutter", "godot"],
    category: "Engineering",
    meta_title: "The stack Hasib uses",
    meta_description:
      "Next.js, Flutter, React Native, Godot, Unity, and WordPress. How Hasib chooses a stack.",
    status: "published",
    published_at: "2026-11-18T00:00:00.000Z",
    updated_at: "2026-11-18T00:00:00.000Z",
  },
  {
    id: "sample-gulpy",
    slug: "building-gulpy",
    title: "Building Gulpy, a small Android game",
    excerpt:
      "Gulpy is a hole-and-swallow arcade game. Grow a hole across a city and an island, and race the round's leaderboard.",
    content_md: `Gulpy: Eat the City! is a casual Android game. You grow a hole, swallow what fits, and try to finish the round ahead of the leaderboard. There is a city map and an island map.

I built the gameplay, the interface, and the Android build myself. The rounds are short on purpose. A phone game that asks for a long session loses people on the bus. The UI has to be readable with one hand, and the art has to match the way the hole moves.

Godot and GDScript are a good fit for this kind of 2D arcade game. Unity and C# are there when a project needs that engine instead. The case study on this site shows the phone screens and what shipped.

If you want something in the same family, a small game with a clear loop and an installable build, that is a conversation I know how to have. The [game hiring page](/hire/game-developer) says what is real and what is only a skill named on the site, and the [Gulpy case study](/case-studies/gulpy) shows the screens.`,
    cover_image_url: "/work/gulpy/feature.webp",
    image_alt: "Gulpy gameplay, a hole-and-swallow arcade game",
    tags: ["godot", "android", "games"],
    category: "Games",
    meta_title: "Building Gulpy, an Android game",
    meta_description: "How Hasib built Gulpy: Eat the City!, a hole-and-swallow Android arcade game.",
    status: "published",
    published_at: "2026-10-12T00:00:00.000Z",
    updated_at: "2026-10-12T00:00:00.000Z",
  },
];
