import { Progress } from "@/components/ui/progress";
import { PARTS, PROGRAM_TITLE, TOTAL_WEEKS, WEEKS } from "@/data/curriculum";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Database,
  Network,
  Rocket,
  Shield,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

type OverviewProps = {
  completedWeeks: Set<number>;
  progressPercent: number;
  currentWeek: number | null;
};

const MASTERY_CARDS = [
  {
    icon: <Cpu className="w-5 h-5" />,
    title: "LLM APIs",
    desc: "OpenAI, Anthropic, streaming, tool use",
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "RAG Systems",
    desc: "Vector DBs, embeddings, semantic search",
  },
  {
    icon: <Network className="w-5 h-5" />,
    title: "Multi-Agent",
    desc: "LangGraph, CrewAI, agent orchestration",
  },
  {
    icon: <Wrench className="w-5 h-5" />,
    title: "Fine-Tuning",
    desc: "LoRA, PEFT, dataset preparation",
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "Production Ops",
    desc: "Caching, observability, cost control",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Security",
    desc: "Guardrails, PII redaction, safety rails",
  },
] as const;

const PREREQUISITES = [
  "Python or JavaScript proficiency (intermediate)",
  "Familiarity with REST APIs and async patterns",
  "Git version control basics",
  "Basic cloud/terminal usage",
  "OpenAI or Anthropic API key (free tier works)",
];

const QUICK_START = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    step: "1",
    title: "Read the overview",
    desc: "Understand the program structure and goals",
  },
  {
    icon: <Wrench className="w-5 h-5" />,
    step: "2",
    title: "Set up environment",
    desc: "Install dependencies and configure API keys",
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    step: "3",
    title: "Start Week 1",
    desc: "Build your first multi-tool ReAct agent",
  },
] as const;

export function Overview({
  completedWeeks,
  progressPercent,
  currentWeek,
}: OverviewProps) {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section
        className="relative px-8 py-12 border-b border-border overflow-hidden"
        data-ocid="overview.section"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.82 0.14 200 / 0.15), transparent)",
          }}
        />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-3 py-1 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-primary font-medium">
              1-Month Enterprise Program
            </span>
          </div>
          <h1 className="text-4xl font-bold text-foreground leading-tight mb-3">
            {PROGRAM_TITLE}
          </h1>
          <p className="text-base text-muted-foreground mb-6 max-w-xl">
            4 weeks of hands-on exercises taking you from LLM basics to
            deploying production-grade, enterprise GenAI applications.
          </p>

          {progressPercent > 0 && (
            <div className="mb-6">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="text-primary">
                  {completedWeeks.size}/{TOTAL_WEEKS} weeks completed
                </span>
              </div>
              <Progress
                value={progressPercent}
                className="h-2 bg-secondary"
                data-ocid="overview.progress"
              />
            </div>
          )}

          <div className="flex gap-3">
            <Link
              to="/week/$weekNum"
              params={{ weekNum: String(currentWeek ?? 1) }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
              data-ocid="overview.start_button"
            >
              {progressPercent > 0 ? "Continue Learning" : "Start Learning"}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/setup"
              className="inline-flex items-center gap-2 bg-secondary border border-border text-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary/80 transition-colors"
              data-ocid="overview.setup_button"
            >
              <Wrench className="w-4 h-4" />
              Setup Environment
            </Link>
          </div>
        </div>
      </section>

      {/* Progress Stat Cards */}
      <section className="px-8 pt-8" data-ocid="overview.stats.section">
        <div className="grid grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
            className="p-5 rounded-xl border border-border bg-card text-center"
            data-ocid="overview.stat.week.card"
          >
            <p className="text-3xl font-bold text-primary">
              {currentWeek !== null ? currentWeek : "✓"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Current Week</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="p-5 rounded-xl border border-border bg-card text-center"
            data-ocid="overview.stat.completed.card"
          >
            <p className="text-3xl font-bold text-emerald-400">
              {completedWeeks.size} / {TOTAL_WEEKS}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Completed</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-5 rounded-xl border border-border bg-card text-center"
            data-ocid="overview.stat.score.card"
          >
            <p className="text-3xl font-bold text-purple-400">
              {progressPercent}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">Total Score</p>
          </motion.div>
        </div>
      </section>

      <div className="px-8 py-8 space-y-10">
        {/* What You'll Master */}
        <section data-ocid="overview.mastery.section">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            🎯 What You'll Master
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {MASTERY_CARDS.map((card, cardIdx) => (
              <motion.div
                key={`mastery-${card.title}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: cardIdx * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
                data-ocid={`overview.mastery.card.${cardIdx + 1}`}
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  {card.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {card.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Weekly Journey */}
        <section data-ocid="overview.curriculum.section">
          <h2 className="text-lg font-semibold text-foreground mb-5">
            🎓 Your 4-Week Learning Journey
          </h2>
          <div className="space-y-6">
            {PARTS.map((part) => (
              <div key={`part-${part.id}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-purple-800/40 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-purple-700/30">
                    PART {part.id}: {part.title}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {part.duration}
                  </span>
                </div>
                <div className="grid gap-2">
                  {WEEKS.filter((w) => w.part === part.id).map((week) => {
                    const done = completedWeeks.has(week.id);
                    return (
                      <div
                        key={`week-card-${week.id}`}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-card/80 transition-colors group"
                        data-ocid={`overview.week.item.${week.id}`}
                      >
                        <Link
                          to="/week/$weekNum"
                          params={{ weekNum: String(week.id) }}
                          className="flex items-center gap-4 flex-1 min-w-0"
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              done
                                ? "bg-emerald-400/15 text-emerald-400"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              week.id
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground">
                              Week {week.id}: {week.title}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {week.exercise.title}
                            </p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs text-muted-foreground hidden sm:block">
                            {week.duration}
                          </span>
                          <Link
                            to="/week/$weekNum"
                            params={{ weekNum: String(week.id) }}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 hover:border-primary/50 transition-colors"
                            data-ocid={`overview.week.editor.button.${week.id}`}
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            Open Editor
                          </Link>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Prerequisites */}
        <section data-ocid="overview.prerequisites.section">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            📋 Prerequisites Checklist
          </h2>
          <div
            className="p-5 rounded-xl border border-border bg-card"
            data-ocid="overview.prerequisites.card"
          >
            <div className="space-y-3">
              {PREREQUISITES.map((item) => (
                <div
                  key={item.slice(0, 20)}
                  className="flex items-center gap-3"
                  data-ocid="overview.prerequisite.item.1"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section data-ocid="overview.quickstart.section">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            🚀 Quick Start
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {QUICK_START.map((s) => (
              <div
                key={`qs-${s.step}`}
                className="flex flex-col gap-3 p-5 rounded-xl border border-border bg-card"
                data-ocid={`overview.quickstart.card.${s.step}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    {s.icon}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Step {s.step}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {s.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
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
    </div>
  );
}
