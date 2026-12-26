import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ScrollProgress } from "@/lib/scrollProgress";
import { Navbar } from "@/components/portfolio/Navbar";

interface ProjectPageLayoutProps {
  title: string;
  metaDescription: string;
  indexLabel: string;
  category: string;
  projectTitle: string;
  subtitle: string;
  summary: string;
  statusLabel: string;
  techStack: { label: string; highlight?: boolean }[];
  githubUrl?: string;
  liveUrl?: string;
  nextProject: {
    label: string;
    title: string;
    to: string;
  };
  children: ReactNode;
}

export const ProjectPageLayout = ({
  title,
  metaDescription,
  indexLabel,
  category,
  projectTitle,
  subtitle,
  summary,
  statusLabel,
  techStack,
  githubUrl,
  liveUrl,
  nextProject,
  children,
}: ProjectPageLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title;

    const metaEl = document.querySelector('meta[name="description"]');
    const previousDescription = metaEl?.getAttribute("content") ?? null;
    if (metaEl) {
      metaEl.setAttribute("content", metaDescription);
    }

    return () => {
      if (metaEl && previousDescription !== null) {
        metaEl.setAttribute("content", previousDescription);
      }
    };
  }, [title, metaDescription]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-bg-primary text-text-primary">
      <ScrollProgress />
      <Navbar />

      <main className="mx-auto max-w-[1120px] px-6 pb-20 pt-24 md:px-10 md:pt-28">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 font-mono text-[12px]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              state={{ scrollTo: "projects" }}
              className="text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ← Back to Projects
            </Link>
            <span className="text-text-faint">/</span>
            <Link
              to="/"
              className="text-text-muted hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Home
            </Link>
          </div>
          <span className="text-text-muted">{indexLabel}</span>
        </nav>

        <header className="border border-border-subtle bg-bg-surface p-7 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="border border-border-subtle bg-bg-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-mono text-accent">
              {category}
            </span>
            <span className="font-mono text-[11px] text-text-muted">{statusLabel}</span>
          </div>

          <h1 className="mt-5 font-display text-[36px] font-extrabold leading-[1.02] text-text-primary md:text-[52px]">
            {projectTitle}
          </h1>
          <p className="mt-2 font-body text-[17px] text-text-muted md:text-[19px]">{subtitle}</p>
          <p className="mt-5 max-w-[70ch] font-body text-[15px] leading-[1.7] text-text-primary/90 md:text-[16px]">
            {summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {techStack.map((item) => (
              <span
                key={item.label}
                className={`border px-2.5 py-1 font-mono text-[11px] ${
                  item.highlight
                    ? "border-border-bold bg-bg-elevated text-text-primary"
                    : "border-border-subtle bg-bg-elevated text-text-muted"
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>

          {(liveUrl || githubUrl) && (
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-5 font-mono text-[12px]">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-accent bg-accent px-4 py-2 font-bold text-bg-primary transition-colors duration-150 hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Live Demo ↗
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-border-bold bg-bg-elevated px-4 py-2 text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  GitHub Repository ↗
                </a>
              )}
            </div>
          )}
        </header>

        <div className="mt-10 space-y-8">{children}</div>

        <footer className="mt-14 grid grid-cols-1 gap-4 border-t border-border-subtle pt-8 sm:grid-cols-2">
          <Link
            to="/"
            state={{ scrollTo: "projects" }}
            className="border border-border-subtle bg-bg-surface p-5 transition-colors duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="font-mono text-[10px] uppercase tracking-mono text-text-muted">Return</div>
            <div className="mt-1.5 font-display text-[18px] font-bold text-text-primary">← Back to Projects</div>
          </Link>

          <Link
            to={nextProject.to}
            className="border border-border-subtle bg-bg-surface p-5 text-left transition-colors duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-right"
          >
            <div className="font-mono text-[10px] uppercase tracking-mono text-accent">{nextProject.label}</div>
            <div className="mt-1.5 font-display text-[18px] font-bold text-text-primary">{nextProject.title} →</div>
          </Link>
        </footer>
      </main>
    </div>
  );
};

export const ProjectSection = ({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) => (
  <section className="border border-border-subtle bg-bg-surface p-6 md:p-8">
    <div className="font-mono text-[11px] uppercase tracking-mono text-accent">{number}</div>
    <h2 className="mt-1.5 font-display text-[22px] font-bold text-text-primary md:text-[26px]">{title}</h2>
    <div className="mt-3.5 h-px w-full bg-border-subtle" />
    <div className="mt-5 space-y-4 font-body text-[15px] leading-[1.7] text-text-muted">{children}</div>
  </section>
);
