import { TOTAL_WEEKS, WEEKS } from "@/data/curriculum";
import { useCallback, useState } from "react";

const STORAGE_KEY = "genai-progress";

export function useProgress() {
  const [completedWeeks, setCompletedWeeks] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const arr = JSON.parse(stored) as number[];
        return new Set(arr);
      }
    } catch {
      // ignore
    }
    return new Set();
  });

  const toggleWeek = useCallback((weekId: number) => {
    setCompletedWeeks((prev) => {
      const next = new Set(prev);
      if (next.has(weekId)) {
        next.delete(weekId);
      } else {
        next.add(weekId);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const isCompleted = useCallback(
    (weekId: number) => completedWeeks.has(weekId),
    [completedWeeks],
  );

  const progressPercent = Math.round((completedWeeks.size / TOTAL_WEEKS) * 100);
  const currentWeek = WEEKS.find((w) => !completedWeeks.has(w.id))?.id ?? null;

  return {
    completedWeeks,
    toggleWeek,
    isCompleted,
    progressPercent,
    currentWeek,
  };
}
