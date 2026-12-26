export const Hero = () => {
  return (
    <section className="border-b border-border-subtle pt-16">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-center">
          <div className="font-mono text-[12px] tracking-mono text-accent">
            JAY SHAH · FINAL-YEAR B.TECH IT · AI &amp; SOFTWARE ENGINEERING
          </div>
          <h1 className="mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-text-primary sm:text-[44px] lg:text-[50px]">
            Building AI-powered products and full-stack software.
          </h1>
          <p className="mt-5 max-w-[60ch] font-body text-[16px] leading-[1.7] text-text-muted">
            I&apos;m a final-year Information Technology student focused on AI engineering and software development. I
            enjoy turning ideas into useful applications, exploring emerging technologies, and building software that
            solves practical problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[12px]">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-accent bg-accent px-5 py-3 font-bold text-bg-primary transition-colors duration-150 hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              View Projects →
            </a>
            <a
              href="/Jay_Shah_Resume.pdf"
              download="Jay_Shah_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="border border-border-bold bg-bg-surface px-5 py-3 font-medium text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Download Resume ↗
            </a>
            <a
              href="https://github.com/jayss005"
              target="_blank"
              rel="noreferrer"
              className="border border-border-subtle px-4 py-3 text-text-muted transition-colors duration-150 hover:border-border-bold hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/jay-shah-045586358"
              target="_blank"
              rel="noreferrer"
              className="border border-border-subtle px-4 py-3 text-text-muted transition-colors duration-150 hover:border-border-bold hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="min-h-[340px] w-full overflow-hidden border border-border-subtle bg-bg-surface sm:min-h-[400px] lg:min-h-0">
          <img
            src="/jay-portrait.jpg"
            alt="Jay Shah"
            className="h-full w-full object-cover object-[50%_20%]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </div>
    </section>
  );
};
