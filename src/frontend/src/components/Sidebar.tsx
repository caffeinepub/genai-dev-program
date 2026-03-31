import { PARTS, TOTAL_WEEKS, WEEKS } from "@/data/curriculum";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  GitBranch,
  LayoutDashboard,
  Lock,
  Settings,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

type SidebarProps = {
  completedWeeks: Set<number>;
  progressPercent: number;
};

export function Sidebar({ completedWeeks, progressPercent }: SidebarProps) {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const [curriculumOpen, setCurriculumOpen] = useState(true);

  const activeWeekId = (() => {
    const match = pathname.match(/^\/week\/(\d+)/);
    return match ? Number.parseInt(match[1]) : null;
  })();

  const currentWeekId =
    WEEKS.find((w) => !completedWeeks.has(w.id))?.id ?? TOTAL_WEEKS;
  const allComplete = progressPercent >= 100;

  return (
    <aside
      className="flex flex-col h-full w-[260px] shrink-0 border-r border-border"
      style={{ background: "oklch(0.10 0.015 245)" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary">
          <Brain className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground leading-tight">
            GenAI Dev
          </p>
          <p className="text-[10px] text-muted-foreground leading-tight">
            Enterprise Program
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4 space-y-1">
        <NavItem
          to="/"
          icon={<LayoutDashboard className="w-4 h-4" />}
          label="Overview"
          active={pathname === "/"}
          data-ocid="nav.overview.link"
        />

        <button
          type="button"
          onClick={() => setCurriculumOpen((v) => !v)}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
          data-ocid="nav.curriculum.toggle"
        >
          <BookOpen className="w-4 h-4" />
          <span className="flex-1 text-left">Curriculum</span>
          {curriculumOpen ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" />
          )}
        </button>

        {curriculumOpen && (
          <div className="ml-3 pl-3 border-l border-border space-y-0.5 mt-1">
            {PARTS.map((part) => (
              <div key={`part-${part.id}`} className="mb-2">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground px-2 py-1">
                  Part {part.id}
                </p>
                {WEEKS.filter((w) => w.part === part.id).map((week) => {
                  const done = completedWeeks.has(week.id);
                  const active = activeWeekId === week.id;
                  const isCurrent = !done && week.id === currentWeekId;

                  return (
                    <Link
                      key={`week-${week.id}`}
                      to="/week/$weekNum"
                      params={{ weekNum: String(week.id) }}
                      data-ocid={`nav.week.link.${week.id}`}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition-colors",
                        active
                          ? "bg-primary/15 text-primary"
                          : done
                            ? "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                            : isCurrent
                              ? "text-foreground hover:bg-white/5"
                              : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                      )}
                    >
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : active || isCurrent ? (
                        <Circle className="w-3.5 h-3.5 text-primary shrink-0" />
                      ) : (
                        <Lock className="w-3 h-3 text-muted-foreground/50 shrink-0" />
                      )}
                      <span className="truncate">
                        W{week.id}: {week.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        <div className="pt-2 border-t border-border mt-2 space-y-1">
          <NavItem
            to="/setup"
            icon={<Settings className="w-4 h-4" />}
            label="Environment Setup"
            active={pathname === "/setup"}
            data-ocid="nav.setup.link"
          />
          <NavItem
            to="/workflow"
            icon={<GitBranch className="w-4 h-4" />}
            label="Workflow"
            active={pathname === "/workflow"}
            data-ocid="nav.workflow.link"
          />
          <NavItem
            to="/progress"
            icon={<TrendingUp className="w-4 h-4" />}
            label="Progress"
            active={pathname === "/progress"}
            data-ocid="nav.progress.link"
          />
          <Link
            to="/certificate"
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
              pathname === "/certificate"
                ? "bg-primary/15 text-primary"
                : allComplete
                  ? "text-amber-400 hover:bg-amber-400/10"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
            data-ocid="nav.certificate.link"
          >
            <Award className="w-4 h-4" />
            <span className="flex-1">Certificate</span>
            {!allComplete && (
              <Lock className="w-3 h-3 text-muted-foreground/50" />
            )}
          </Link>
        </div>
      </nav>

      {/* Progress footer */}
      <div className="px-5 py-4 border-t border-border">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-muted-foreground">Program Progress</span>
          <span className="text-primary font-semibold">
            {completedWeeks.size}/{TOTAL_WEEKS} weeks
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5">
          {progressPercent}% complete
        </p>
      </div>
    </aside>
  );
}

function NavItem({
  to,
  icon,
  label,
  active,
  ...props
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  [key: string]: unknown;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
        active
          ? "bg-primary/15 text-primary"
          : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
      )}
      {...(props as Record<string, unknown>)}
    >
      {icon}
      {label}
    </Link>
  );
}
