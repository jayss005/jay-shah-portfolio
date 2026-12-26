import { SectionHeader } from "./SectionHeader";

const internTech = ["Java", "Spring Boot", "Angular", "MySQL"];

export const Experience = () => {
  return (
    <section id="experience" className="border-b border-border-subtle py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6 md:px-10">
        <SectionHeader
          number="// 02"
          title="Experience & Education"
          subtitle="Industry internship & academic background"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.9fr]">
          {/* Internship */}
          <article className="border border-border-subtle border-l-2 border-l-accent bg-bg-surface p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono text-[11px] uppercase tracking-mono text-accent">Experience</div>
              <span className="font-mono text-[12px] text-text-muted">June 2025 – July 2025</span>
            </div>

            <h3 className="mt-2 font-display text-[22px] font-bold text-text-primary">
              Software Intern — Soft Test Labs
            </h3>

            <ul className="mt-4 space-y-2.5 font-body text-[15px] leading-[1.65] text-text-muted">
              <li>• Developed full-stack application features using Java Spring Boot, Angular, and MySQL.</li>
              <li>• Worked on REST API development and frontend integration.</li>
              <li>• Contributed to application functionality across frontend and backend components.</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {internTech.map((t) => (
                <span
                  key={t}
                  className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Education */}
          <article id="education" className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-mono text-[11px] uppercase tracking-mono text-accent">Education</div>
                <span className="font-mono text-[12px] text-text-muted">Expected May 2027</span>
              </div>

              <h3 className="mt-2 font-display text-[22px] font-bold text-text-primary">
                B.Tech Information Technology
              </h3>
              <p className="mt-1 font-body text-[15px] text-text-muted">
                Walchand Institute of Technology, Solapur
              </p>

              <div className="mt-5 inline-block border border-border-subtle bg-bg-elevated px-3.5 py-2 font-mono text-[13px] font-medium text-text-primary">
                CGPA: <span className="text-accent">9.42 / 10</span>
              </div>
            </div>

            <div className="mt-6 border-t border-border-subtle pt-4">
              <div className="font-mono text-[10px] uppercase tracking-mono text-text-muted">
                Certifications
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted">
                  AWS — Cloud Architecting
                </span>
                <span className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted">
                  JPMorgan Chase — SWE Simulation
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
