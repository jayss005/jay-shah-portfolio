import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActive(location.pathname.startsWith("/projects") ? "projects" : "");
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [location.pathname]);

  const go = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-border-subtle transition-colors duration-150"
        style={{
          background: scrolled ? "hsl(var(--bg-primary) / 0.92)" : "hsl(var(--bg-primary))",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-6 md:px-10"
        >
          <button
            type="button"
            onClick={() => go("top")}
            className="font-display text-[17px] font-bold tracking-tight text-text-primary transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Jay Shah
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative py-1 font-mono text-[12px] uppercase tracking-mono transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive ? "text-accent" : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {item.label}
                  {isActive && <span className="absolute bottom-0 left-0 h-[1px] w-full bg-accent" />}
                </button>
              );
            })}
            <a
              href="/Jay_Shah_Resume.pdf"
              download="Jay_Shah_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="border border-border-bold bg-bg-surface px-3.5 py-1.5 font-mono text-[12px] font-medium text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Resume ↗
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="relative flex h-10 w-10 items-center justify-center border border-border-subtle text-text-primary transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="relative h-4 w-5">
              <span
                className="absolute left-0 top-0 block h-[2px] w-full bg-current transition-transform duration-150"
                style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute left-0 top-[7px] block h-[2px] w-full bg-current transition-opacity duration-150"
                style={{ opacity: open ? 0 : 1 }}
              />
              <span
                className="absolute left-0 top-[14px] block h-[2px] w-full bg-current transition-transform duration-150"
                style={{ transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`fixed inset-0 top-16 z-40 flex flex-col justify-between border-t border-border-subtle bg-bg-primary px-6 py-8 transition-opacity duration-150 md:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => go(item.id)}
              className="border-b border-border-subtle py-4 text-left font-display text-2xl font-bold text-text-primary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </button>
          ))}
          <a
            href="/Jay_Shah_Resume.pdf"
            download="Jay_Shah_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center justify-center border border-accent bg-accent px-5 py-3.5 font-mono text-[13px] font-bold text-bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Download Resume ↗
          </a>
        </div>
      </div>
    </>
  );
};
