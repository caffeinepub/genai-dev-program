import { CodeBlock } from "@/components/CodeBlock";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

const PREREQS = [
  "Python 3.10+ installed",
  "Node.js 18+ (for JS projects)",
  "Git configured",
  "OpenAI API key obtained",
  "Anthropic API key obtained",
  "LangSmith account created",
  "Docker Desktop installed",
];

const INSTALL_CODE = `# Core dependencies
pip install langchain openai anthropic chromadb
pip install langchain-community langsmith guardrails-ai

# Structured outputs & validation
pip install pydantic>=2.0 instructor

# RAG & embeddings
pip install sentence-transformers pypdf2 faiss-cpu

# Multi-agent frameworks
pip install langgraph crewai

# Production & observability
pip install redis langsmith deepeval ragas

# Security
pip install presidio-analyzer presidio-anonymizer spacy
python -m spacy download en_core_web_lg`;

const API_CONFIG = `# Add to your .env file (never commit this!)
export OPENAI_API_KEY="sk-your-openai-key-here"
export ANTHROPIC_API_KEY="sk-ant-your-anthropic-key-here"
export LANGSMITH_API_KEY="ls-your-langsmith-key-here"
export LANGSMITH_PROJECT="genai-enterprise-program"
export LANGCHAIN_TRACING_V2="true"

# Optional: Vector DB
export PINECONE_API_KEY="your-pinecone-key"
export CHROMA_HOST="localhost"
export CHROMA_PORT="8000"`;

const VERIFY_CODE = `import openai
import anthropic
import langchain

# Test OpenAI
client = openai.OpenAI()
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello!"}]
)
print("OpenAI:", response.choices[0].message.content)

# Test Anthropic  
client = anthropic.Anthropic()
message = client.messages.create(
    model="claude-3-haiku-20240307",
    max_tokens=100,
    messages=[{"role": "user", "content": "Hello!"}]
)
print("Anthropic:", message.content[0].text)

print("\n✅ Setup complete! You're ready to start Week 1.")`;

export function Setup() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleItem = (i: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="animate-fade-in">
      <div className="px-8 py-6 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">
          ⚙️ Environment Setup
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Get your development environment ready for the GenAI program.
        </p>
      </div>

      <div className="px-8 py-6 space-y-8">
        <section data-ocid="setup.prerequisites.section">
          <h2 className="text-base font-semibold text-foreground mb-4">
            📋 Prerequisites Checklist
          </h2>
          <div className="p-5 rounded-xl border border-border bg-card space-y-3">
            {PREREQS.map((item, prereqIdx) => (
              <div
                key={item.slice(0, 20)}
                className="flex items-center gap-3"
                data-ocid={`setup.prereq.item.${prereqIdx + 1}`}
              >
                <Checkbox
                  id={`prereq-${prereqIdx}`}
                  checked={checkedItems.has(prereqIdx)}
                  onCheckedChange={() => toggleItem(prereqIdx)}
                  className="border-border data-[state=checked]:bg-primary"
                  data-ocid={`setup.prereq.checkbox.${prereqIdx + 1}`}
                />
                <label
                  htmlFor={`prereq-${prereqIdx}`}
                  className={`text-sm cursor-pointer transition-colors ${
                    checkedItems.has(prereqIdx)
                      ? "text-muted-foreground line-through"
                      : "text-foreground"
                  }`}
                >
                  {item}
                </label>
                {checkedItems.has(prereqIdx) && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />
                )}
              </div>
            ))}
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground">
                {checkedItems.size}/{PREREQS.length} prerequisites completed
              </p>
            </div>
          </div>
        </section>

        <section data-ocid="setup.install.section">
          <h2 className="text-base font-semibold text-foreground mb-4">
            🚀 Quick Installation
          </h2>
          <CodeBlock
            code={INSTALL_CODE}
            language="bash"
            filename="install.sh"
          />
        </section>

        <section data-ocid="setup.api.section">
          <h2 className="text-base font-semibold text-foreground mb-2">
            🔑 API Configuration
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Create a{" "}
            <code className="bg-muted px-1 py-0.5 rounded text-xs">.env</code>{" "}
            file in your project root:
          </p>
          <CodeBlock code={API_CONFIG} language="bash" filename=".env" />
        </section>

        <section data-ocid="setup.verify.section">
          <h2 className="text-base font-semibold text-foreground mb-2">
            ✅ Verify Installation
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Run this script to verify your environment is configured correctly:
          </p>
          <CodeBlock
            code={VERIFY_CODE}
            language="python"
            filename="verify_setup.py"
          />
        </section>
      </div>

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
