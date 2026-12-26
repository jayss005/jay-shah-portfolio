import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./SectionHeader";

const EMAIL = "jaysshah235@gmail.com";

const externalLinks = [
  {
    label: "GITHUB",
    value: "github.com/jayss005",
    href: "https://github.com/jayss005",
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/jay-shah-045586358",
    href: "https://linkedin.com/in/jay-shah-045586358",
  },
];

export const About = () => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fail silently if clipboard API is unavailable or blocked
    }
  };
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-6 md:px-10">
        <SectionHeader
          number="// 04"
          title="About & Contact"
          subtitle="Engineering focus, resume, and direct links"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.9fr]">
          <div className="space-y-4 font-body text-[15px] leading-[1.75] text-text-muted md:text-[16px]">
            <p className="text-text-primary">
              I&apos;m a final-year Information Technology student interested in building software that solves
              meaningful problems. I enjoy exploring how technology works, learning new concepts, and turning ideas into
              practical applications.
            </p>
            <p>
              My interests span AI engineering, software development, and system design. I like working across the
              stack—from designing user-facing experiences to building backend systems and exploring how AI can make
              applications more capable.
            </p>
            <p>
              Outside individual projects, I&apos;m continuously strengthening my fundamentals, experimenting with new
              technologies, and improving the way I approach engineering challenges.
            </p>
          </div>

          <div id="contact" className="border border-border-subtle bg-bg-surface p-6 md:p-7">
            <div className="font-mono text-[11px] uppercase tracking-mono text-accent">
              Get in Touch
            </div>

            <div className="mt-4 divide-y divide-border-subtle">
              <div className="flex items-center justify-between gap-3 py-3.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group min-w-0 flex-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="font-mono text-[10px] uppercase tracking-mono text-text-muted">
                    EMAIL
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[13px] text-text-primary transition-colors group-hover:text-accent">
                    {EMAIL}
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`shrink-0 border px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    copied
                      ? "border-[#A3E635] bg-[#181C1F] text-[#A3E635]"
                      : "border-[#24292E] bg-[#181C1F] text-[#9AA4AE] hover:border-[#3D4752] hover:text-[#ECEFF1]"
                  }`}
                >
                  {copied ? "COPIED" : "COPY"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>

              {externalLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-mono text-text-muted">
                      {item.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[13px] text-text-primary transition-colors group-hover:text-accent">
                      {item.value}
                    </div>
                  </div>
                  <span className="font-mono text-[13px] text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <a
              href="/Jay_Shah_Resume.pdf"
              download="Jay_Shah_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-5 block w-full border border-accent bg-accent px-4 py-3 text-center font-mono text-[12px] font-bold text-bg-primary transition-colors duration-150 hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Download Resume (PDF) ↗
            </a>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6 font-mono text-[11px] text-text-muted">
          <span>Jay Shah · AI &amp; Full-Stack Engineer</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Back to Top ↑
          </button>
        </footer>
      </div>
    </section>
  );
};
