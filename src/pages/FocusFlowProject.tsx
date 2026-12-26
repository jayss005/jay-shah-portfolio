import focusFlowMockup from "@/assets/focusflow-mockup.png";
import { ProjectPageLayout, ProjectSection } from "@/components/portfolio/ProjectPageLayout";

const focusTech = [
  { label: "Next.js", highlight: true },
  { label: "TypeScript", highlight: true },
  { label: "React" },
  { label: "Firebase Auth", highlight: true },
  { label: "Cloud Firestore", highlight: true },
  { label: "Tailwind CSS" },
  { label: "Zod" },
  { label: "TipTap" },
  { label: "DOMPurify" },
  { label: "dnd-kit" },
];

const features = [
  {
    name: "Kanban Task Management",
    detail: "Drag-and-drop task boards built with dnd-kit for organizing personal and workspace tasks.",
  },
  {
    name: "Habit Tracking",
    detail: "Daily and weekly habit streaks with optimistic UI updates and safeguards against race conditions.",
  },
  {
    name: "Pomodoro Timer",
    detail: "Focused work sessions with recorded session history.",
  },
  {
    name: "Rich-Text & Voice Journaling",
    detail: "TipTap rich-text editor paired with voice dictation support.",
  },
  {
    name: "Team Workspaces",
    detail: "Shared workspaces for inviting members and collaborating on group tasks.",
  },
  {
    name: "Data Export & Account Deletion",
    detail: "User-initiated data export and account deletion flows.",
  },
];

const engineeringDecisions = [
  {
    decision: "Zod validation before Firestore writes",
    rationale: "Validates client-side payloads against typed schemas before writing documents to Cloud Firestore.",
  },
  {
    decision: "DOMPurify HTML sanitization",
    rationale: "Sanitizes TipTap rich-text HTML output prior to rendering to mitigate XSS risks in journal entries.",
  },
  {
    decision: "Authentication & onboarding edge cases",
    rationale:
      "Supports email/password and Google OAuth, username reservation during onboarding, and explicit handling for OAuth timeouts and provider conflicts.",
  },
  {
    decision: "Optimistic habit state with race-condition guards",
    rationale:
      "Updates habit toggles immediately in the UI while guarding against out-of-order async Firestore responses.",
  },
];

const FocusFlowProject = () => {
  return (
    <ProjectPageLayout
      title="FocusFlow — Productivity and Team Collaboration Platform | Jay Shah"
      metaDescription="FocusFlow: a deployed Next.js, TypeScript, and Firebase productivity platform combining Kanban boards, habit tracking, Pomodoro sessions, journaling, and team workspaces."
      indexLabel="PROJECT 02 // FULL-STACK ENGINEERING"
      category="Full-Stack Product · Deployed"
      projectTitle="FocusFlow"
      subtitle="Bringing personal productivity and team collaboration into a single Next.js & Firebase workspace."
      summary="Managing tasks, habits, focused work sessions, and team notes often requires switching across disconnected apps. FocusFlow consolidates these workflows into one deployed web application built with Next.js, TypeScript, and Firebase."
      statusLabel="Deployed on Vercel"
      techStack={focusTech}
      liveUrl="https://focusflow-gamma-six.vercel.app/"
      nextProject={{
        label: "Next Project · AI Engineering",
        title: "Finwise — Deterministic AI Personal Finance",
        to: "/projects/finwise",
      }}
    >
      {/* Product-led visual showcase */}
      <section aria-label="FocusFlow Application Preview" className="border border-border-subtle bg-bg-surface p-4 md:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="uppercase tracking-mono text-accent">Product Preview</span>
          <span className="text-text-muted">FocusFlow Landing &amp; Core Modules</span>
        </div>
        <div className="overflow-hidden border border-border-subtle bg-bg-primary">
          <img
            src={focusFlowMockup}
            alt="FocusFlow application interface preview showing task list, Deep Work 25:00 Pomodoro timer, and 7-day Habit Streak"
            className="w-full object-cover"
          />
        </div>
      </section>

      <ProjectSection number="// 01" title="Product Overview & Capabilities">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.name} className="border border-border-subtle bg-bg-elevated p-4">
              <h3 className="font-display text-[15px] font-bold text-text-primary">{f.name}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-text-muted">{f.detail}</p>
            </div>
          ))}
        </div>
      </ProjectSection>

      <ProjectSection number="// 02" title="Technical Architecture">
        <p className="text-text-primary">
          FocusFlow is built with Next.js and TypeScript, using the Firebase Web SDK for client-side authentication,
          Cloud Firestore reads/writes, and real-time listeners.
        </p>
        <p>
          Client state and form inputs are validated with Zod before persistence, and user-authored rich-text content
          from TipTap is sanitized with DOMPurify before rendering.
        </p>
      </ProjectSection>

      <ProjectSection number="// 03" title="Engineering Decisions">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {engineeringDecisions.map((item) => (
            <div key={item.decision} className="border border-border-subtle bg-bg-elevated p-5">
              <h3 className="font-display text-[16px] font-bold text-text-primary">{item.decision}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-text-muted">{item.rationale}</p>
            </div>
          ))}
        </div>
      </ProjectSection>

      <ProjectSection number="// 04" title="Project Status & Known Limitations">
        <ul className="space-y-2">
          <li>• Deployed live on Vercel and developed independently end-to-end.</li>
          <li>• Current implementation has limitations in group-task synchronization across shared workspaces.</li>
          <li>• Does not currently include a repository-managed automated test suite.</li>
        </ul>
      </ProjectSection>
    </ProjectPageLayout>
  );
};

export default FocusFlowProject;
