import { Link } from "react-router-dom";
import focusFlowMockup from "@/assets/focusflow-mockup.png";
import { SectionHeader } from "./SectionHeader";

const finwiseTech = ["Python", "FastAPI", "CrewAI", "Gemini", "Pydantic", "SQLite"];
const focusFlowTech = ["Next.js", "TypeScript", "React", "Firebase", "Cloud Firestore", "Tailwind CSS"];

export const Projects = () => {
  return (
    <section id="projects" className="border-b border-border-subtle py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6 md:px-10">
        <SectionHeader
          number="// 01"
          title="Featured Projects"
          subtitle="Flagship AI systems & full-stack engineering"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: Finwise — Architecture-led */}
          <article className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-7 transition-colors duration-150 hover:border-border-bold md:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-mono text-accent">
                  01 · AI Engineering
                </span>
                <span className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Local Prototype
                </span>
              </div>

              <h3 className="mt-4 font-display text-[28px] font-bold leading-tight text-text-primary md:text-[32px]">
                Finwise
              </h3>
              <p className="mt-1 font-body text-[14px] text-text-muted">
                AI-Powered Personal Finance Assistant
              </p>

              {/* Inline SVG 5-stage Hybrid Pipeline Diagram */}
              <div className="mt-5 border border-[#24292E] bg-[#0B0D0E] p-4">
                {/* Desktop / Tablet Horizontal SVG (>= 640px) */}
                <svg
                  viewBox="0 0 560 74"
                  className="hidden h-auto w-full sm:block"
                  role="img"
                  aria-label="Finwise 5-stage hybrid pipeline: User Prompt to CrewAI / Gemini to Validation (Pydantic) to Deterministic Python to SQLite"
                >
                  <defs>
                    <marker
                      id="finwise-arrow-muted"
                      viewBox="0 0 8 8"
                      refX="7"
                      refY="4"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#3D4752" />
                    </marker>
                    <marker
                      id="finwise-arrow-accent"
                      viewBox="0 0 8 8"
                      refX="7"
                      refY="4"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#A3E635" />
                    </marker>
                  </defs>

                  {/* Stage 1: User Prompt */}
                  <rect x="0" y="9" width="94" height="56" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="47" y="34" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    User
                  </text>
                  <text x="47" y="49" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    Prompt
                  </text>

                  {/* Arrow 1 -> 2 */}
                  <line x1="94" y1="37" x2="112" y2="37" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted)" />

                  {/* Stage 2: CrewAI / Gemini */}
                  <rect x="114" y="9" width="96" height="56" fill="#121517" stroke="#3D4752" strokeWidth="1" />
                  <text x="162" y="34" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    CrewAI /
                  </text>
                  <text x="162" y="49" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    Gemini
                  </text>

                  {/* Arrow 2 -> 3 */}
                  <line x1="210" y1="37" x2="228" y2="37" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted)" />

                  {/* Stage 3: Validation */}
                  <rect x="230" y="9" width="94" height="56" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="277" y="34" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    Validation
                  </text>
                  <text x="277" y="49" textAnchor="middle" fill="#9AA4AE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    Pydantic
                  </text>

                  {/* Arrow 3 -> 4 (Deterministic path) */}
                  <line x1="324" y1="37" x2="342" y2="37" stroke="#A3E635" strokeWidth="1" markerEnd="url(#finwise-arrow-accent)" />

                  {/* Stage 4: Deterministic Python */}
                  <rect x="344" y="9" width="110" height="56" fill="#181C1F" stroke="#A3E635" strokeWidth="1" />
                  <rect x="344" y="9" width="110" height="2" fill="#A3E635" />
                  <text x="399" y="34" textAnchor="middle" fill="#A3E635" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">
                    Deterministic
                  </text>
                  <text x="399" y="49" textAnchor="middle" fill="#A3E635" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600">
                    Python
                  </text>

                  {/* Arrow 4 -> 5 */}
                  <line x1="454" y1="37" x2="472" y2="37" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted)" />

                  {/* Stage 5: SQLite */}
                  <rect x="474" y="9" width="86" height="56" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="517" y="34" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
                    SQLite
                  </text>
                  <text x="517" y="49" textAnchor="middle" fill="#9AA4AE" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                    Local DB
                  </text>
                </svg>

                {/* Mobile Vertical SVG (< 640px) */}
                <svg
                  viewBox="0 0 280 250"
                  className="block h-auto w-full sm:hidden"
                  role="img"
                  aria-label="Finwise 5-stage hybrid pipeline: User Prompt to CrewAI / Gemini to Validation (Pydantic) to Deterministic Python to SQLite"
                >
                  <defs>
                    <marker
                      id="finwise-arrow-muted-m"
                      viewBox="0 0 8 8"
                      refX="7"
                      refY="4"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#3D4752" />
                    </marker>
                    <marker
                      id="finwise-arrow-accent-m"
                      viewBox="0 0 8 8"
                      refX="7"
                      refY="4"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#A3E635" />
                    </marker>
                  </defs>

                  <rect x="4" y="4" width="272" height="36" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="140" y="26" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    01 · User Prompt
                  </text>
                  <line x1="140" y1="40" x2="140" y2="54" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted-m)" />

                  <rect x="4" y="56" width="272" height="36" fill="#121517" stroke="#3D4752" strokeWidth="1" />
                  <text x="140" y="78" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    02 · CrewAI / Gemini
                  </text>
                  <line x1="140" y1="92" x2="140" y2="106" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted-m)" />

                  <rect x="4" y="108" width="272" height="36" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="140" y="130" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    03 · Validation (Pydantic)
                  </text>
                  <line x1="140" y1="144" x2="140" y2="158" stroke="#A3E635" strokeWidth="1" markerEnd="url(#finwise-arrow-accent-m)" />

                  <rect x="4" y="160" width="272" height="36" fill="#181C1F" stroke="#A3E635" strokeWidth="1" />
                  <rect x="4" y="160" width="272" height="2" fill="#A3E635" />
                  <text x="140" y="182" textAnchor="middle" fill="#A3E635" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                    04 · Deterministic Python
                  </text>
                  <line x1="140" y1="196" x2="140" y2="210" stroke="#3D4752" strokeWidth="1" markerEnd="url(#finwise-arrow-muted-m)" />

                  <rect x="4" y="212" width="272" height="36" fill="#181C1F" stroke="#24292E" strokeWidth="1" />
                  <text x="140" y="234" textAnchor="middle" fill="#ECEFF1" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    05 · SQLite (Local DB)
                  </text>
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#24292E] pt-2.5 font-mono text-[10px] tracking-[0.08em]">
                  <span className="text-[#9AA4AE]">// HYBRID PIPELINE · NO LLM MATH</span>
                  <span className="text-[#A3E635]">140 TESTS · 20 CONCURRENT</span>
                </div>
              </div>

              <p className="mt-4 font-body text-[15px] leading-[1.65] text-text-primary/90">
                Replaces manual expense tracking with a conversational finance assistant that delegates intent
                extraction and explanation to LLMs while keeping budgets, goals, and balances in deterministic Python.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {finwiseTech.map((t) => (
                  <span
                    key={t}
                    className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-5 font-mono text-[12px]">
              <Link
                to="/projects/finwise"
                className="border border-accent bg-accent px-4 py-2 font-bold text-bg-primary transition-colors duration-150 hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Read Case Study →
              </Link>
              <a
                href="https://github.com/jayss005"
                target="_blank"
                rel="noreferrer"
                className="border border-border-bold px-4 py-2 text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                GitHub ↗
              </a>
            </div>
          </article>

          {/* Card 2: FocusFlow — Product-led */}
          <article className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-7 transition-colors duration-150 hover:border-border-bold md:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-mono text-accent">
                  02 · Full-Stack Engineering
                </span>
                <span className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-primary">
                  Live on Vercel
                </span>
              </div>

              <h3 className="mt-4 font-display text-[28px] font-bold leading-tight text-text-primary md:text-[32px]">
                FocusFlow
              </h3>
              <p className="mt-1 font-body text-[14px] text-text-muted">
                Productivity and Team Collaboration Platform
              </p>

              <p className="mt-4 font-body text-[15px] leading-[1.65] text-text-primary/90">
                A deployed full-stack productivity workspace combining Kanban boards, habit tracking, Pomodoro
                sessions, rich-text journaling, and shared team spaces.
              </p>

              {/* Product-led visual preview */}
              <div className="mt-5 overflow-hidden border border-border-subtle bg-bg-elevated">
                <img
                  src={focusFlowMockup}
                  alt="FocusFlow web application landing screen showing tasks, Pomodoro timer, and habit streak"
                  className="h-36 w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {focusFlowTech.map((t) => (
                  <span
                    key={t}
                    className="border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-5 font-mono text-[12px]">
              <Link
                to="/projects/focusflow"
                className="border border-accent bg-accent px-4 py-2 font-bold text-bg-primary transition-colors duration-150 hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Explore FocusFlow →
              </Link>
              <a
                href="https://focusflow-gamma-six.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="border border-border-bold px-4 py-2 text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Live Demo ↗
              </a>
            </div>
          </article>
        </div>

        {/* Capstone Status Strip */}
        <div className="mt-8 flex flex-col gap-3 border border-[#24292E] bg-[#121517] p-4 md:flex-row md:items-center md:justify-between md:p-5">
          <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-4">
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A3E635]">
              // IN PROGRESS
            </span>
            <div>
              <h3 className="font-display text-[16px] font-bold leading-snug text-[#ECEFF1]">
                AI-Based Exercise Guidance &amp; Posture Correction App
              </h3>
              <p className="mt-0.5 font-body text-sm text-[#9AA4AE]">
                B.Tech final-year capstone — offline-first Android prototype using Google ML Kit Pose Detection &amp;
                SQLite (Side-to-Side Head Tilt implemented, 56 passing automated tests).
              </p>
            </div>
          </div>
          <span className="shrink-0 self-start border border-[#24292E] bg-[#181C1F] px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] text-[#9AA4AE] md:self-center">
            CAPSTONE · 2027
          </span>
        </div>
      </div>
    </section>
  );
};
