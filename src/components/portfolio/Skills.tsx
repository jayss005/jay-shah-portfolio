import { SectionHeader } from "./SectionHeader";

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Java", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    label: "AI & ML",
    items: ["CrewAI", "Google Gemini API", "Google ML Kit Pose Detection"],
  },
  {
    label: "Backend & APIs",
    items: ["FastAPI", "Spring Boot", "REST APIs", "Pydantic", "Spring Mail"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Angular", "Tailwind CSS", "Zod", "DOMPurify"],
  },
  {
    label: "Databases & Tools",
    items: ["MySQL", "SQLite", "Firebase (Firestore, Auth)", "Git", "GitHub", "Postman", "VS Code", "Vercel", "unittest"],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="border-b border-border-subtle py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6 md:px-10">
        <SectionHeader
          number="// 03"
          title="Technical Skills"
          subtitle="Core languages, frameworks, and tools"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="border border-border-subtle bg-bg-surface p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-mono text-accent">
                {group.label}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[12px] text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
