import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/sonner";
import { useProgress } from "@/hooks/useProgress";
import { CertificatePage } from "@/pages/CertificatePage";
import { Overview } from "@/pages/Overview";
import { ProgressPage } from "@/pages/ProgressPage";
import { Setup } from "@/pages/Setup";
import { WeekDetail } from "@/pages/WeekDetail";
import { Workflow } from "@/pages/Workflow";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

function AppLayout() {
  const { completedWeeks, progressPercent } = useProgress();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        completedWeeks={completedWeeks}
        progressPercent={progressPercent}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar progressPercent={progressPercent} />
        <ScrollArea className="flex-1">
          <main>
            <Outlet />
          </main>
        </ScrollArea>
      </div>
      <Toaster />
    </div>
  );
}

function OverviewWrapper() {
  const { completedWeeks, progressPercent, currentWeek } = useProgress();
  return (
    <Overview
      completedWeeks={completedWeeks}
      progressPercent={progressPercent}
      currentWeek={currentWeek}
    />
  );
}

function WeekWrapper() {
  const { completedWeeks, toggleWeek, progressPercent } = useProgress();
  return (
    <WeekDetail
      completedWeeks={completedWeeks}
      progressPercent={progressPercent}
      toggleWeek={toggleWeek}
    />
  );
}

function ProgressWrapper() {
  const { completedWeeks, toggleWeek, progressPercent } = useProgress();
  return (
    <ProgressPage
      completedWeeks={completedWeeks}
      progressPercent={progressPercent}
      toggleWeek={toggleWeek}
    />
  );
}

function CertificateWrapper() {
  const { progressPercent } = useProgress();
  return <CertificatePage progressPercent={progressPercent} />;
}

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: OverviewWrapper,
});

const weekRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/week/$weekNum",
  component: WeekWrapper,
});

const setupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/setup",
  component: Setup,
});

const workflowRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/workflow",
  component: Workflow,
});

const progressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/progress",
  component: ProgressWrapper,
});

const certificateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/certificate",
  component: CertificateWrapper,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  weekRoute,
  setupRoute,
  workflowRoute,
  progressRoute,
  certificateRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
