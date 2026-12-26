import { ProjectPageLayout, ProjectSection } from "@/components/portfolio/ProjectPageLayout";

const finwiseTech = [
  { label: "Python", highlight: true },
  { label: "FastAPI", highlight: true },
  { label: "CrewAI", highlight: true },
  { label: "Gemini", highlight: true },
  { label: "Pydantic", highlight: true },
  { label: "SQLite" },
  { label: "React" },
];

const engineeringDecisions = [
  {
    decision: "Separate language interpretation from financial arithmetic",
    rationale:
      "LLMs are strong at intent extraction and natural-language explanation, but unreliable for exact financial math. All totals, budgets, and affordability scenarios are computed in deterministic Python.",
  },
  {
    decision: "Pydantic validation at the AI-to-backend boundary",
    rationale:
      "Structured outputs from the Analyzer Agent are validated against strict Pydantic schemas before any calculation or database write executes.",
  },
  {
    decision: "Stateful multi-turn conversation workflows",
    rationale:
      "Supports missing-parameter follow-ups, explicit user confirmations before mutations, cancellation, and topic switching without corrupting financial state.",
  },
  {
    decision: "Atomic SQLite transactions & domain localization",
    rationale:
      "Goal-linked financial updates run inside atomic SQLite transactions, with Indian currency formatting (lakh and crore) and IST date handling built into the backend layer.",
  },
];

const FinwiseProject = () => {
  return (
    <ProjectPageLayout
      title="Finwise — AI Personal Finance Assistant | Jay Shah"
      metaDescription="Finwise: an AI personal finance assistant combining a two-agent CrewAI workflow, Pydantic validation, Python financial calculations, FastAPI, and SQLite."
      indexLabel="PROJECT 01 // AI ENGINEERING"
      category="AI Systems · Personal Finance"
      projectTitle="Finwise"
      subtitle="Conversational personal finance assistant for transactions, budgets, goals, and affordability analysis."
      summary="Tracking expenses, managing budgets, and evaluating affordability often requires manual spreadsheet work, while generic chatbots hallucinate arithmetic and lack persistent financial state. Finwise provides a conversational interface backed by structured validation and local SQLite persistence."
      statusLabel="Local Python / FastAPI system"
      techStack={finwiseTech}
      nextProject={{
        label: "Next Project · Full-Stack",
        title: "FocusFlow — Productivity & Collaboration",
        to: "/projects/focusflow",
      }}
    >
      <ProjectSection number="// 01" title="System Architecture">
        <p className="text-text-primary">
          Each request moves through five isolated stages from natural-language input to verified response.
        </p>

        {/* Visual Architecture Diagram */}
        <div
          role="region"
          aria-label="Finwise System Architecture Diagram"
          className="mt-5 border border-border-subtle bg-bg-primary p-5 md:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 font-mono text-[11px]">
            <span className="uppercase tracking-mono text-accent">System Data Flow</span>
            <span className="text-text-muted">Two-Agent CrewAI + FastAPI + SQLite</span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:items-stretch">
            {/* Step 1 */}
            <div className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-3.5">
              <div className="font-mono text-[10px] text-text-muted">01 · INPUT</div>
              <div className="mt-1 font-display text-[14px] font-bold text-text-primary">User Query</div>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                Natural-language financial query or command
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-3.5">
              <div className="font-mono text-[10px] text-accent">02 · AGENT 1</div>
              <div className="mt-1 font-display text-[14px] font-bold text-text-primary">Analyzer Agent</div>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                CrewAI + Gemini extracts intent &amp; parameters
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col justify-between border border-accent bg-bg-elevated p-3.5">
              <div className="font-mono text-[10px] text-accent">03 · BOUNDARY</div>
              <div className="mt-1 font-display text-[14px] font-bold text-text-primary">Pydantic Gate</div>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                Validates schema &amp; types before execution
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col justify-between border border-border-bold bg-bg-surface p-3.5">
              <div className="font-mono text-[10px] text-accent">04 · EXECUTION</div>
              <div className="mt-1 font-display text-[14px] font-bold text-text-primary">Python + SQLite</div>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                Financial calculations &amp; atomic DB writes
              </p>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col justify-between border border-border-subtle bg-bg-surface p-3.5">
              <div className="font-mono text-[10px] text-accent">05 · AGENT 2</div>
              <div className="mt-1 font-display text-[14px] font-bold text-text-primary">Advisor Agent</div>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                Explains verified results in plain language
              </p>
            </div>
          </div>
        </div>
      </ProjectSection>

      <ProjectSection number="// 02" title="Core Capabilities">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <li className="border border-border-subtle bg-bg-elevated p-4">
            <div className="font-mono text-[12px] uppercase tracking-mono text-text-primary">
              Transaction Management
            </div>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Record, categorize, and query expenses and income in local SQLite storage.
            </p>
          </li>
          <li className="border border-border-subtle bg-bg-elevated p-4">
            <div className="font-mono text-[12px] uppercase tracking-mono text-text-primary">
              Budget &amp; Goal Management
            </div>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Track category budgets, savings targets, and goal-linked contributions.
            </p>
          </li>
          <li className="border border-border-subtle bg-bg-elevated p-4">
            <div className="font-mono text-[12px] uppercase tracking-mono text-text-primary">
              Natural-Language Queries
            </div>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Ask questions about spending activity, balances, and progress in plain language.
            </p>
          </li>
          <li className="border border-border-subtle bg-bg-elevated p-4">
            <div className="font-mono text-[12px] uppercase tracking-mono text-text-primary">
              Affordability &amp; Scenario Analysis
            </div>
            <p className="mt-1.5 text-[14px] text-text-muted">
              Evaluate hypothetical purchases and budget trade-offs against current balances.
            </p>
          </li>
        </ul>
      </ProjectSection>

      <ProjectSection number="// 03" title="Key Engineering Decisions">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {engineeringDecisions.map((item) => (
            <div key={item.decision} className="border border-border-subtle bg-bg-elevated p-5">
              <h3 className="font-display text-[16px] font-bold text-text-primary">{item.decision}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-text-muted">{item.rationale}</p>
            </div>
          ))}
        </div>
      </ProjectSection>

      <ProjectSection number="// 04" title="Testing & Verification Evidence">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-border-subtle bg-bg-elevated p-5">
            <div className="font-display text-[32px] font-extrabold text-accent">140</div>
            <div className="mt-1 font-mono text-[12px] text-text-primary">Passing Backend Tests</div>
            <p className="mt-2 text-[13px] text-text-muted">
              Covers financial calculations, Pydantic validation, multi-turn confirmation workflows, and SQLite
              operations.
            </p>
          </div>
          <div className="border border-border-subtle bg-bg-elevated p-5">
            <div className="font-display text-[32px] font-extrabold text-accent">20</div>
            <div className="mt-1 font-mono text-[12px] text-text-primary">20 Concurrent Requests</div>
            <p className="mt-2 text-[13px] text-text-muted">
              Verifies thread safety and database consistency under concurrent FastAPI requests.
            </p>
          </div>
        </div>
        <p className="text-[14px]">
          <strong className="text-text-primary">Testing scope note:</strong> LLM calls are mocked during automated
          testing; these results verify deterministic backend behavior rather than live Gemini model accuracy or
          production scale.
        </p>
      </ProjectSection>

      <ProjectSection number="// 05" title="Current Scope & Limitations">
        <ul className="space-y-2">
          <li>• Runs locally with a single-user SQLite database (not a multi-tenant cloud deployment).</li>
          <li>• Relies on conversational and manual entry without live external bank or brokerage integrations.</li>
        </ul>
      </ProjectSection>
    </ProjectPageLayout>
  );
};

export default FinwiseProject;
