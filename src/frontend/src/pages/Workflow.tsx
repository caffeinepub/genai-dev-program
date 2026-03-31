import { CodeBlock } from "@/components/CodeBlock";

const REPO_SETUP = `# Clone the starter repository
git clone https://github.com/your-org/genai-enterprise-program.git
cd genai-enterprise-program

# Create your branch
git checkout -b your-name/week-exercises

# Install dependencies
pip install -r requirements.txt
cp .env.example .env  # Add your API keys`;

const WEEKLY_PROCESS = [
  {
    step: 1,
    title: "Read the Exercise Brief",
    desc: "Navigate to the week page and read all topics, concepts, and instructions before coding.",
  },
  {
    step: 2,
    title: "Set Up Your Environment",
    desc: "Create a week-specific folder: mkdir week-N && cd week-N. Copy the code skeleton.",
  },
  {
    step: 3,
    title: "Implement the Exercise",
    desc: "Follow the numbered steps in order. Commit progress after each step.",
  },
  {
    step: 4,
    title: "Run Tests",
    desc: "Run the provided test suite: pytest tests/week_N/ -v. All tests must pass.",
  },
  {
    step: 5,
    title: "Write Your Reflection",
    desc: "Add a REFLECTION.md: what worked, what didn't, what you'd do differently.",
  },
  {
    step: 6,
    title: "Mark as Complete",
    desc: "Click 'Mark as Complete' in the sidebar to update your progress tracker.",
  },
];

const CAPSTONE_REQS = `# Capstone Project Requirements

## Deliverables
1. Working end-to-end GenAI application (deployed)
2. Architecture Decision Record (ADR.md)
3. Evaluation report (RAGAS + DeepEval results)
4. 10-minute demo video or live presentation

## Evaluation Criteria
- Correctness: Does the application work as specified?
- Architecture: Is the design sound and production-ready?
- Security: Are guardrails and PII handling implemented?
- Testing: Is there an automated eval suite with >80% pass rate?
- Documentation: Is the ADR complete and well-reasoned?`;

export function Workflow() {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-8 py-6 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">
          📁 Implementation & Evaluation Workflow
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Follow this process for every weekly exercise and the capstone
          project.
        </p>
      </div>

      <div className="px-8 py-6 space-y-8">
        {/* Step 1: Repo Setup */}
        <section data-ocid="workflow.repo.section">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">
              1
            </div>
            <h2 className="text-base font-semibold text-foreground">
              Repository Setup
            </h2>
          </div>
          <CodeBlock code={REPO_SETUP} language="bash" filename="setup.sh" />
        </section>

        {/* Step 2: Weekly Process */}
        <section data-ocid="workflow.process.section">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">
              2
            </div>
            <h2 className="text-base font-semibold text-foreground">
              Weekly Implementation Process
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[18px] top-6 bottom-6 w-px bg-border" />
            <div className="space-y-3">
              {WEEKLY_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 relative"
                  data-ocid={`workflow.step.item.${item.step}`}
                >
                  <div className="w-9 h-9 rounded-full bg-card border border-border text-sm font-semibold text-foreground flex items-center justify-center shrink-0 relative z-10">
                    {item.step}
                  </div>
                  <div className="flex-1 p-4 rounded-xl border border-border bg-card">
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step 3: Capstone */}
        <section data-ocid="workflow.capstone.section">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">
              3
            </div>
            <h2 className="text-base font-semibold text-foreground">
              Capstone Project (Final Evaluation)
            </h2>
          </div>
          <div className="mb-4 p-4 rounded-xl border border-primary/20 bg-primary/5">
            <p className="text-sm text-muted-foreground">
              The capstone project is Week 10. It combines everything from the
              program into a single, deployed, production-grade GenAI
              application with full evaluation.
            </p>
          </div>
          <CodeBlock
            code={CAPSTONE_REQS}
            language="bash"
            filename="CAPSTONE.md"
          />
        </section>
      </div>

      {/* Footer */}
      <footer className="px-8 py-5 border-t border-border mt-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with{" "}
          <span className="text-red-400">♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
