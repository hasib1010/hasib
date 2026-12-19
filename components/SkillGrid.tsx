import type { ElementType } from "react";
import {
  SiFigma,
  SiFlutter,
  SiGodotengine,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
  SiUnity,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiNestjs,
  SiGraphql,
  SiDocker,
  SiWordpress,
  SiSquarespace,
  SiWebflow,
  SiSupabase,
} from "react-icons/si";
import { Code2 } from "lucide-react";

const groups: {
  label: string;
  note: string;
  items: { name: string; Icon: ElementType; color: string }[];
}[] = [
  {
    label: "Web Apps",
    note: "Product interfaces",
    items: [
      { name: "React", Icon: SiReact, color: "#149ECA" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#111111" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    label: "CMS",
    note: "WordPress, Squarespace, and Webflow",
    items: [
      { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
      { name: "Squarespace", Icon: SiSquarespace, color: "#000000" },
      { name: "Webflow", Icon: SiWebflow, color: "#146EF5" },
    ],
  },
  {
    label: "Mobile Apps",
    note: "iOS and Android",
    items: [
      { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
      { name: "React Native", Icon: SiReact, color: "#087EA4" },
    ],
  },
  {
    label: "E-commerce",
    note: "Checkout and catalogues",
    items: [
      { name: "Next.js", Icon: SiNextdotjs, color: "#111111" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#3C873A" },
    ],
  },
  {
    label: "Backend/API",
    note: "NestJS, Node, Python, Java, databases",
    items: [
      { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#3C873A" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Java", Icon: Code2, color: "#007396" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Redis", Icon: SiRedis, color: "#DC382D" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
      { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    label: "Game Dev",
    note: "Mobile arcade and casual",
    items: [
      { name: "Godot / GDScript", Icon: SiGodotengine, color: "#478CBF" },
      { name: "Unity / C#", Icon: SiUnity, color: "#222222" },
    ],
  },
  {
    label: "UI/UX",
    note: "Concepts through to build",
    items: [{ name: "Figma", Icon: SiFigma, color: "#F24E1E" }],
  },
];

export default function SkillGrid() {
  return (
    <ul className="skill-grid">
      {groups.map((group) => (
        <li key={group.label} className="skill-card">
          <h3>{group.label}</h3>
          <p>{group.note}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.name}>
                <item.Icon aria-hidden="true" color={item.color} />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
