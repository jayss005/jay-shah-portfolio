import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/portfolio/Navbar";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page Not Found | Jay Shah";
  }, []);

  return (
    <div className="min-h-screen w-full bg-bg-primary text-text-primary">
      <Navbar />
      <main className="mx-auto flex min-h-screen max-w-[1120px] flex-col justify-center px-6 pt-16 md:px-10">
        <div className="max-w-xl border border-border-subtle bg-bg-surface p-8 md:p-10">
          <div className="font-mono text-[12px] tracking-mono text-accent">ERROR // 404</div>
          <h1 className="mt-3 font-display text-[36px] font-bold leading-tight text-text-primary md:text-[44px]">
            Page not found
          </h1>
          <p className="mt-3 font-body text-[15px] leading-[1.7] text-text-muted">
            The route you requested does not exist. You can return to the portfolio overview or inspect one of the
            featured project case studies.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-[12px]">
            <Link
              to="/"
              className="border border-accent bg-accent px-4 py-2.5 font-bold text-bg-primary transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ← Back to Home
            </Link>
            <Link
              to="/projects/finwise"
              className="border border-border-bold bg-bg-elevated px-4 py-2.5 text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              View Finwise →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
