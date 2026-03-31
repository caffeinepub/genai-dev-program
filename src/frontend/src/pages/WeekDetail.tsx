import { CodeBlock } from "@/components/CodeBlock";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WEEKS } from "@/data/curriculum";
import { Link, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe,
  Lightbulb,
  Loader2,
  Play,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { Suspense, lazy, useEffect, useState } from "react";

const Editor = lazy(() => import("@monaco-editor/react"));

type WeekDetailProps = {
  completedWeeks: Set<number>;
  progressPercent: number;
  toggleWeek: (id: number) => void;
};

type RunOutput = {
  stdout: string;
  stderr: string;
} | null;

export function WeekDetail({
  completedWeeks,
  progressPercent,
  toggleWeek,
}: WeekDetailProps) {
  const { weekNum } = useParams({ from: "/week/$weekNum" });
  const weekId = Number.parseInt(weekNum ?? "1");
  const week = WEEKS.find((w) => w.id === weekId);
  const [output, setOutput] = useState<RunOutput>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [editorCode, setEditorCode] = useState(week?.codeSnippet.code ?? "");

  useEffect(() => {
    setEditorCode(week?.codeSnippet.code ?? "");
    setOutput(null);
  }, [week?.codeSnippet.code]);

  if (!week) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Week not found.
      </div>
    );
  }

  const done = completedWeeks.has(weekId);
  const prevWeek = WEEKS.find((w) => w.id === weekId - 1);
  const nextWeek = WEEKS.find((w) => w.id === weekId + 1);

  const resourceIcon = (type: string) => {
    switch (type) {
      case "paper":
        return <FileText className="w-3.5 h-3.5" />;
      case "api":
        return <FlaskConical className="w-3.5 h-3.5" />;
      default:
        return <Globe className="w-3.5 h-3.5" />;
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);
    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "python",
          version: "3.10.0",
          files: [{ name: "main.py", content: editorCode }],
        }),
      });
      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setOutput({
        stdout: data.run?.stdout ?? "",
        stderr: data.run?.stderr ?? "",
      });
    } catch (err) {
      setOutput({
        stdout: "",
        stderr: err instanceof Error ? err.message : "Unknown error occurred.",
      });
    } finally {
      setIsRunning(false);
    }
  };

  const hasOutput = output !== null;
  const hasStderr = hasOutput && output.stderr.trim().length > 0;
  const hasStdout = hasOutput && output.stdout.trim().length > 0;
  const displayText = hasOutput
    ? hasStdout || hasStderr
      ? null // rendered separately
      : "No output."
    : null;

  return (
    <motion.div
      key={weekId}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="animate-fade-in"
    >
      {/* Header */}
      <div className="px-8 py-6 border-b border-border">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-purple-800/40 text-purple-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-purple-700/30">
                {week.partLabel}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {week.duration}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Week {week.id}: {week.title}
            </h1>
          </div>
          <Button
            onClick={() => toggleWeek(weekId)}
            className={`shrink-0 flex items-center gap-2 ${
              done
                ? "bg-emerald-400/15 text-emerald-400 border border-emerald-400/30 hover:bg-emerald-400/25"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
            data-ocid="week.complete.button"
          >
            {done ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Completed
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" /> Mark Complete
              </>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            Program progress
          </span>
          <Progress
            value={progressPercent}
            className="flex-1 h-1.5 bg-secondary"
          />
          <span className="text-xs text-primary">{progressPercent}%</span>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* Code Editor Tabs — shown prominently at the top */}
        <div
          className="rounded-xl border border-primary/30 bg-card overflow-hidden"
          data-ocid="week.code.section"
        >
          <div
            className="px-6 py-3 border-b border-primary/20 flex items-center gap-3"
            style={{ background: "oklch(0.10 0.02 245)" }}
          >
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                Code Reference &amp; Practice Editor
              </span>
            </div>
            <span className="ml-auto text-xs text-primary/70 bg-primary/10 border border-primary/20 rounded-full px-2.5 py-0.5">
              Live Python Execution
            </span>
          </div>
          <div className="p-5">
            <Tabs defaultValue="editor" data-ocid="week.code.tab">
              <TabsList className="bg-secondary border border-border mb-4">
                <TabsTrigger
                  value="reference"
                  data-ocid="week.code.reference.tab"
                >
                  📄 Code Reference
                </TabsTrigger>
                <TabsTrigger value="editor" data-ocid="week.code.editor.tab">
                  ⌨️ Practice Editor
                </TabsTrigger>
              </TabsList>

              <TabsContent value="reference">
                <CodeBlock
                  code={week.codeSnippet.code}
                  language={week.codeSnippet.language}
                  filename={week.codeSnippet.filename}
                />
              </TabsContent>

              <TabsContent value="editor">
                <div className="rounded-xl overflow-hidden border border-border">
                  <div
                    className="flex items-center justify-between px-4 py-2 border-b border-border"
                    style={{ background: "oklch(0.10 0.015 245)" }}
                  >
                    <span className="text-xs text-muted-foreground font-mono">
                      {week.codeSnippet.filename}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60">
                      {week.codeSnippet.language}
                    </span>
                  </div>
                  <Suspense
                    fallback={
                      <div
                        className="flex items-center justify-center h-80 bg-[#1e1e1e] text-muted-foreground text-sm"
                        data-ocid="week.editor.loading_state"
                      >
                        Loading editor...
                      </div>
                    }
                  >
                    <Editor
                      height="320px"
                      language={week.codeSnippet.language}
                      value={editorCode}
                      onChange={(val) => setEditorCode(val ?? "")}
                      theme="vs-dark"
                      options={{
                        minimap: { enabled: false },
                        fontSize: 13,
                        lineHeight: 1.6,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        padding: { top: 12, bottom: 12 },
                      }}
                      data-ocid="week.editor"
                    />
                  </Suspense>
                </div>

                <div className="flex items-center gap-3 mt-3">
                  <Button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-60"
                    data-ocid="week.run.button"
                  >
                    {isRunning ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />▶ Run Code
                      </>
                    )}
                  </Button>
                  {hasOutput && (
                    <Button
                      variant="ghost"
                      onClick={() => setOutput(null)}
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                      data-ocid="week.clear.button"
                    >
                      <X className="w-3.5 h-3.5" />
                      Clear
                    </Button>
                  )}
                </div>

                {isRunning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 rounded-xl border border-border overflow-hidden"
                    data-ocid="week.output.loading_state"
                  >
                    <div
                      className="px-4 py-3 flex items-center gap-2"
                      style={{ background: "oklch(0.10 0.015 245)" }}
                    >
                      <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                      <span className="text-xs text-muted-foreground">
                        Executing Python via Piston sandbox...
                      </span>
                    </div>
                  </motion.div>
                )}

                {hasOutput && !isRunning && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-xl border overflow-hidden"
                    style={{
                      borderColor: hasStderr
                        ? "oklch(0.55 0.18 40 / 0.4)"
                        : "oklch(0.55 0.18 145 / 0.4)",
                    }}
                    data-ocid="week.output.panel"
                  >
                    <div
                      className="px-4 py-2 border-b flex items-center gap-2"
                      style={{
                        borderColor: hasStderr
                          ? "oklch(0.55 0.18 40 / 0.2)"
                          : "oklch(0.55 0.18 145 / 0.2)",
                        background: hasStderr
                          ? "oklch(0.12 0.02 40)"
                          : "oklch(0.12 0.02 145)",
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{
                          background: hasStderr
                            ? "oklch(0.75 0.18 40)"
                            : "oklch(0.75 0.18 145)",
                        }}
                      />
                      <span
                        className="text-xs font-medium"
                        style={{
                          color: hasStderr
                            ? "oklch(0.75 0.18 40)"
                            : "oklch(0.75 0.18 145)",
                        }}
                      >
                        {hasStderr ? "Error / stderr" : "Output"}
                      </span>
                    </div>
                    {displayText !== null ? (
                      <pre
                        className="p-4 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto"
                        style={{ background: "oklch(0.10 0.02 145)" }}
                      >
                        {displayText}
                      </pre>
                    ) : (
                      <div style={{ background: "oklch(0.10 0.015 245)" }}>
                        {hasStdout && (
                          <pre
                            className="p-4 text-xs font-mono leading-relaxed overflow-x-auto"
                            style={{ color: "oklch(0.82 0.16 145)" }}
                          >
                            {output.stdout}
                          </pre>
                        )}
                        {hasStderr && (
                          <pre
                            className="p-4 text-xs font-mono leading-relaxed overflow-x-auto border-t"
                            style={{
                              color: "oklch(0.78 0.18 40)",
                              borderColor: "oklch(0.55 0.18 40 / 0.2)",
                              background: "oklch(0.10 0.02 40)",
                            }}
                          >
                            {output.stderr}
                          </pre>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Two column: topics + overview */}
        <div className="grid md:grid-cols-2 gap-4">
          <div
            className="p-5 rounded-xl border border-border bg-card"
            data-ocid="week.topics.card"
          >
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              This Week's Topics
            </h3>
            <ul className="space-y-2">
              {week.topics.map((topic, topicIdx) => (
                <li
                  key={`topic-${week.id}-${topicIdx}`}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-medium">
                    {topicIdx + 1}
                  </span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="p-5 rounded-xl border border-primary/20 bg-primary/5"
            data-ocid="week.overview.card"
          >
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              Weekly Overview
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {week.exercise.description}
            </p>
            <div className="mt-4 pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground">
                <span className="text-primary font-medium">Goal:</span> Complete
                the exercise below and mark this week as done.
              </p>
            </div>
          </div>
        </div>

        {/* Exercise Card */}
        <div
          className="rounded-xl border border-border bg-card overflow-hidden"
          data-ocid="week.exercise.card"
        >
          <div
            className="px-6 py-4 border-b border-border flex items-center gap-3"
            style={{ background: "oklch(0.10 0.015 245)" }}
          >
            <span className="bg-primary/15 text-primary text-xs font-bold px-3 py-1 rounded-full">
              EXERCISE
            </span>
            <h2 className="text-base font-semibold text-foreground">
              {week.exercise.title}
            </h2>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                Instructions
              </h4>
              <ol className="space-y-3">
                {week.exercise.steps.map((step, stepIdx) => (
                  <li
                    key={`step-${week.id}-${stepIdx}`}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                    data-ocid={`week.exercise.step.${stepIdx + 1}`}
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary border border-border text-foreground text-xs flex items-center justify-center font-semibold">
                      {stepIdx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                Key Concepts
              </h4>
              <div className="flex flex-wrap gap-2">
                {week.keyConcepts.map((concept, conceptIdx) => (
                  <span
                    key={`concept-${week.id}-${conceptIdx}`}
                    className="text-xs bg-secondary border border-border text-foreground px-3 py-1.5 rounded-lg"
                    data-ocid={`week.concept.item.${conceptIdx + 1}`}
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div data-ocid="week.resources.section">
          <h3 className="text-sm font-semibold text-foreground mb-3">
            📚 Additional Resources
          </h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {week.resources.map((resource, resIdx) => (
              <a
                key={`resource-${week.id}-${resIdx}`}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors group"
                data-ocid={`week.resource.item.${resIdx + 1}`}
              >
                <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  {resourceIcon(resource.type)}
                </div>
                <span className="flex-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {resource.title}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          {prevWeek ? (
            <Link
              to="/week/$weekNum"
              params={{ weekNum: String(prevWeek.id) }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="week.prev.link"
            >
              <ChevronLeft className="w-4 h-4" />
              Week {prevWeek.id}: {prevWeek.title}
            </Link>
          ) : (
            <div />
          )}
          {nextWeek ? (
            <Link
              to="/week/$weekNum"
              params={{ weekNum: String(nextWeek.id) }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="week.next.link"
            >
              Week {nextWeek.id}: {nextWeek.title}
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      <footer className="px-8 py-5 border-t border-border">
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
    </motion.div>
  );
}
