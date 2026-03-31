import { Input } from "@/components/ui/input";
import { WEEKS } from "@/data/curriculum";
import { useRouterState } from "@tanstack/react-router";
import { Bell, Search, User } from "lucide-react";

type TopBarProps = {
  progressPercent: number;
};

export function TopBar({ progressPercent }: TopBarProps) {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const breadcrumb = (() => {
    if (pathname === "/") return ["Home", "GenAI Developer Path"];
    if (pathname === "/setup") return ["Setup", "Environment Setup"];
    if (pathname === "/workflow")
      return ["Workflow", "Implementation Workflow"];
    if (pathname === "/progress") return ["Progress", "Your Progress"];
    const match = pathname.match(/^\/week\/(\d+)/);
    if (match) {
      const week = WEEKS.find((w) => w.id === Number.parseInt(match[1]));
      return ["Curriculum", week ? `Week ${week.id}: ${week.title}` : "Week"];
    }
    return ["Active", "GenAI Developer Path"];
  })();

  return (
    <div
      className="flex items-center gap-4 px-6 py-3 border-b border-border shrink-0"
      style={{ background: "oklch(0.09 0.01 245)" }}
    >
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search topics, exercises..."
          className="pl-9 h-9 bg-muted/50 border-border text-sm rounded-xl focus-visible:ring-primary/50"
          data-ocid="topbar.search_input"
        />
      </div>

      <div className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>{breadcrumb[0]}</span>
        <span className="text-muted-foreground/40">›</span>
        <span className="text-foreground">{breadcrumb[1]}</span>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <button
          type="button"
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors relative"
          data-ocid="topbar.notifications.button"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary" />
        </button>

        <div className="flex items-center gap-2 bg-muted/50 rounded-xl px-3 py-1.5 border border-border">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-foreground leading-none">
              Developer
            </p>
            <p className="text-[10px] text-primary leading-none mt-0.5">
              Progress: {progressPercent}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
