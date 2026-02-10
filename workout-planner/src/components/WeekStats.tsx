import { DAYS } from "@/lib/constants";
import type { WeeklyPlan } from "@/lib/types";

type WeekStatsProps = {
  plan: WeeklyPlan;
};

export function WeekStats({ plan }: WeekStatsProps) {
  const workouts = DAYS.flatMap((day) => plan[day.key]);
  const totalDuration = workouts.reduce(
    (sum, workout) => sum + workout.duration,
    0
  );
  const totalExercises = workouts.reduce(
    (sum, workout) => sum + workout.exercises.length,
    0
  );

  const focusCounts = workouts.reduce<Record<string, number>>((acc, workout) => {
    acc[workout.focus] = (acc[workout.focus] ?? 0) + 1;
    return acc;
  }, {});

  const mostFrequentFocus =
    Object.entries(focusCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "TBD";

  return (
    <section className="grid grid-cols-2 gap-3 rounded-3xl border border-zinc-100 bg-zinc-900 p-5 text-white shadow-[0_35px_60px_-35px_rgba(30,64,175,0.4)] sm:grid-cols-4">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-white/60">
          This Week
        </p>
        <p className="text-2xl font-semibold">{workouts.length}</p>
        <p className="text-xs text-white/60">planned sessions</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-white/60">
          Volume
        </p>
        <p className="text-2xl font-semibold">{totalDuration}</p>
        <p className="text-xs text-white/60">minutes scheduled</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-white/60">
          Exercises
        </p>
        <p className="text-2xl font-semibold">{totalExercises}</p>
        <p className="text-xs text-white/60">moves in plan</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-white/60">
          Focus Trend
        </p>
        <p className="text-lg font-semibold">{mostFrequentFocus}</p>
        <p className="text-xs text-white/60">most frequent focus</p>
      </div>
    </section>
  );
}
