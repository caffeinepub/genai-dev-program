import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PARTS, TOTAL_WEEKS, WEEKS } from "@/data/curriculum";
import { Link } from "@tanstack/react-router";
import { Award, CheckCircle2, Circle, Clock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

type ProgressPageProps = {
  completedWeeks: Set<number>;
  progressPercent: number;
  toggleWeek: (id: number) => void;
};

const SUMMARY_STATS = [
  { label: "Weeks Completed", colorClass: "text-primary" },
  { label: "Hours Completed", colorClass: "text-emerald-400" },
  { label: "Overall Progress", colorClass: "text-purple-400" },
] as const;

export function ProgressPage({
  completedWeeks,
  progressPercent,
  toggleWeek,
}: ProgressPageProps) {
  const totalHours = WEEKS.reduce(
    (sum, w) => sum + Number.parseFloat(w.duration),
    0,
  );
  const completedHours = WEEKS.filter((w) => completedWeeks.has(w.id)).reduce(
    (sum, w) => sum + Number.parseFloat(w.duration),
    0,
  );

  const statValues = [
    `${completedWeeks.size}/${TOTAL_WEEKS}`,
    `${completedHours.toFixed(0)}/${totalHours.toFixed(0)}h`,
    `${progressPercent}%`,
  ];

  return (
    <div className="animate-fade-in">
      <div className="px-8 py-6 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          Your Progress
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your journey through the GenAI Developer Program.
        </p>
      </div>

      <div className="px-8 py-6 space-y-6">
        <div
          className="grid grid-cols-3 gap-4"
          data-ocid="progress.summary.section"
        >
          {SUMMARY_STATS.map((stat, statIdx) => (
            <div
              key={`stat-${stat.label}`}
              className="p-5 rounded-xl border border-border bg-card text-center"
              data-ocid={`progress.stat.card.${statIdx + 1}`}
            >
              <p className={`text-2xl font-bold ${stat.colorClass}`}>
                {statValues[statIdx]}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-xl border border-border bg-card">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-foreground font-medium">
              Overall Completion
            </span>
            <span className="text-primary">{progressPercent}%</span>
          </div>
          <Progress
            value={progressPercent}
            className="h-3 bg-secondary"
            data-ocid="progress.overall.bar"
          />
        </div>

        {PARTS.map((part) => {
          const partWeeks = WEEKS.filter((w) => w.part === part.id);
          const partCompleted = partWeeks.filter((w) =>
            completedWeeks.has(w.id),
          ).length;
          const partPercent = Math.round(
            (partCompleted / partWeeks.length) * 100,
          );

          return (
            <div
              key={`part-${part.id}`}
              data-ocid={`progress.part.section.${part.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-purple-800/40 text-purple-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-purple-700/30">
                    PART {part.id}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {part.title}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {partCompleted}/{partWeeks.length} weeks
                </span>
              </div>
              <Progress
                value={partPercent}
                className="h-1.5 bg-secondary mb-3"
              />
              <div className="space-y-2">
                {partWeeks.map((week) => {
                  const done = completedWeeks.has(week.id);
                  return (
                    <div
                      key={`week-row-${week.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/20 transition-colors"
                      data-ocid={`progress.week.item.${week.id}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleWeek(week.id)}
                        className="shrink-0"
                        data-ocid={`progress.week.toggle.${week.id}`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <Link
                          to="/week/$weekNum"
                          params={{ weekNum: String(week.id) }}
                          className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                        >
                          Week {week.id}: {week.title}
                        </Link>
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        {week.duration}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Certificate Banner */}
        {progressPercent === 100 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-xl border-2 text-center"
            style={{
              borderColor: "oklch(0.75 0.15 85 / 0.6)",
              background: "oklch(0.75 0.15 85 / 0.06)",
            }}
            data-ocid="progress.certificate.banner"
          >
            <Award
              className="w-10 h-10 mx-auto mb-3"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h3 className="text-lg font-bold text-foreground mb-1">
              🎉 Program Complete!
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              You've completed all {TOTAL_WEEKS} weeks. Your certificate is
              ready!
            </p>
            <Link to="/certificate">
              <Button
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold"
                data-ocid="progress.get_certificate.button"
              >
                <Award className="w-4 h-4 mr-2" />
                Get Your Certificate
              </Button>
            </Link>
          </motion.div>
        )}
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
