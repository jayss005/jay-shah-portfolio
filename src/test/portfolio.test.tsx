import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "@/App";

beforeEach(() => {
  window.history.pushState({}, "", "/");
  window.scrollTo = vi.fn();

  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = "";
      thresholds = [];
    } as unknown as typeof IntersectionObserver;
  }

  Element.prototype.scrollIntoView = vi.fn();
});

describe("Portfolio application", () => {
  it("renders the main portfolio page with hero identity and portrait column", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Building AI-powered products and full-stack software\./i }),
    ).toBeInTheDocument();
    const portrait = screen.getByRole("img", { name: "Jay Shah" });
    expect(portrait).toBeInTheDocument();
    expect(portrait).toHaveAttribute("src", "/jay-portrait.jpg");
    expect(screen.queryByLabelText("Engineering Snapshot")).not.toBeInTheDocument();
  });

  it("renders the Finwise inline SVG pipeline and Capstone status strip", () => {
    render(<App />);
    const diagrams = screen.getAllByRole("img", { name: /Finwise 5-stage hybrid pipeline/i });
    expect(diagrams.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("// HYBRID PIPELINE · NO LLM MATH")).toBeInTheDocument();
    expect(screen.getByText("140 TESTS · 20 CONCURRENT")).toBeInTheDocument();
    expect(screen.getByText("// IN PROGRESS")).toBeInTheDocument();
    expect(screen.getByText("AI-Based Exercise Guidance & Posture Correction App")).toBeInTheDocument();
    expect(screen.getByText("CAPSTONE · 2027")).toBeInTheDocument();
  });

  it("renders concrete technical skills without unearned tools", () => {
    render(<App />);
    expect(screen.getByText("Google ML Kit Pose Detection")).toBeInTheDocument();
    expect(screen.getByText("Firebase (Firestore, Auth)")).toBeInTheDocument();
    expect(screen.getByText("unittest")).toBeInTheDocument();
    expect(screen.queryByText("Flutter")).not.toBeInTheDocument();
    expect(screen.queryByText("Dart")).not.toBeInTheDocument();
    expect(screen.queryByText("Kotlin")).not.toBeInTheDocument();
    expect(screen.queryByText("Prompt Engineering")).not.toBeInTheDocument();
  });

  it("copies email address to clipboard with accessible feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(<App />);
    const copyBtn = screen.getByRole("button", { name: "Copy email address" });
    expect(copyBtn).toHaveTextContent("COPY");
    fireEvent.click(copyBtn);
    expect(writeText).toHaveBeenCalledWith("jaysshah235@gmail.com");
    expect(await screen.findByRole("button", { name: "Copy email address" })).toHaveTextContent("COPIED");
  });

  it("supports mobile drawer aria-expanded, tabIndex, and Escape key closing", () => {
    const { container } = render(<App />);
    const toggleBtn = screen.getByRole("button", { name: "Open navigation menu" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    const mobileNav = container.querySelector("#mobile-nav");
    expect(mobileNav).toHaveAttribute("aria-hidden", "true");
    const closedButtons = mobileNav!.querySelectorAll("button, a");
    closedButtons.forEach((el) => expect(el).toHaveAttribute("tabindex", "-1"));

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    expect(mobileNav).toHaveAttribute("aria-hidden", "false");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the restructured homepage sections in order", () => {
    const { container } = render(<App />);
    const requiredIds = ["projects", "experience", "skills", "about", "contact"];
    for (const id of requiredIds) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    expect(container.querySelectorAll("section").length).toBe(5);
  });

  it("maps navigation buttons to valid section IDs", () => {
    const { container } = render(<App />);
    const navTargets: Record<string, string> = {
      Projects: "projects",
      Experience: "experience",
      Skills: "skills",
      About: "about",
      Contact: "contact",
    };

    for (const [label, sectionId] of Object.entries(navTargets)) {
      const targetEl = container.querySelector(`#${sectionId}`);
      expect(targetEl).toBeInTheDocument();

      const navButtons = screen.getAllByRole("button", { name: label });
      expect(navButtons.length).toBeGreaterThan(0);
      fireEvent.click(navButtons[0]);
      expect(targetEl!.scrollIntoView).toHaveBeenCalled();
    }
  });

  it("includes expected external links and resume download links", () => {
    const { container } = render(<App />);
    const hrefs = Array.from(container.querySelectorAll("a")).map((el) => el.getAttribute("href"));

    expect(hrefs).toContain("https://github.com/jayss005");
    expect(hrefs).toContain("https://linkedin.com/in/jay-shah-045586358");
    expect(hrefs).toContain("https://focusflow-gamma-six.vercel.app/");
    expect(hrefs).toContain("mailto:jaysshah235@gmail.com");

    const resumeLinks = hrefs.filter((h) => h === "/Jay_Shah_Resume.pdf");
    expect(resumeLinks.length).toBeGreaterThanOrEqual(3);
    expect(hrefs).toContain("/projects/finwise");
    expect(hrefs).toContain("/projects/focusflow");
  });

  it("renders dedicated Finwise and FocusFlow project pages with back navigation", () => {
    window.history.pushState({}, "", "/projects/finwise");
    const { container, unmount } = render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Finwise" })).toBeInTheDocument();
    expect(screen.getByLabelText("Finwise System Architecture Diagram")).toBeInTheDocument();
    expect(screen.getByText(/140/)).toBeInTheDocument();
    expect(screen.getByText("20 Concurrent Requests")).toBeInTheDocument();
    expect(screen.getByText(/LLM calls are mocked during automated testing/i)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/csv|bank statement/i);
    expect(screen.getAllByRole("link", { name: /← Back to Projects/i })[0]).toHaveAttribute("href", "/");
    unmount();

    window.history.pushState({}, "", "/projects/focusflow");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "FocusFlow" })).toBeInTheDocument();
    expect(screen.getByLabelText("FocusFlow Application Preview")).toBeInTheDocument();
    expect(screen.getByText(/limitations in group-task synchronization/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /← Back to Projects/i })[0]).toHaveAttribute("href", "/");
  });
});
