import { DAYS } from "@/lib/constants";
import type { ScheduledWorkout, WeeklyPlan } from "@/lib/types";

type WeeklyScheduleProps = {
  plan: WeeklyPlan;
  selectedId: string | null;
  onSelectWorkout: (workout: ScheduledWorkout) => void;
  onDeleteWorkout: (day: keyof WeeklyPlan, workoutId: string) => void;
};

const intensityColors = {
  easy: "bg-emerald-500",
  moderate: "bg-amber-500",
  hard: "bg-rose-500",
} as const;

export function WeeklySchedule({
  plan,
  selectedId,
  onSelectWorkout,
  onDeleteWorkout,
}: WeeklyScheduleProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Weekly Schedule</h2>
        <span className="text-sm text-zinc-500">Tap a workout to view</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {DAYS.map((day) => {
          const workouts = plan[day.key];
          return (
            <article
              key={day.key}
              className="rounded-3xl border border-zinc-100 bg-white p-4 shadow-[0_20px_45px_-30px_rgba(15,23,42,.3)]"
            >
              <header className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-zinc-800">{day.label}</h3>
                  <p className="text-xs uppercase tracking-wide text-zinc-400">
                    {workouts.length}{" "}
                    {workouts.length === 1 ? "session" : "sessions"}
                  </p>
                </div>
              </header>

              <div className="mt-3 space-y-3">
                {workouts.length === 0 ? (
                  <p className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-400">
                    No workouts planned yet.
                  </p>
                ) : (
                  workouts.map((workout) => {
                    const isSelected = selectedId === workout.id;
                    return (
                    <button
                      key={workout.id}
                      type="button"
                      onClick={() => onSelectWorkout(workout)}
                      className={`group flex w-full flex-col gap-2 rounded-2xl border bg-zinc-50 p-3 text-left transition hover:-translate-y-0.5 hover:border-zinc-200 hover:bg-zinc-100 ${
                        isSelected
                          ? "border-blue-400/70 shadow-[0_10px_30px_-20px_rgba(29,78,216,0.8)]"
                          : "border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-medium text-zinc-800">
                        <span>{workout.title}</span>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                          <span>{workout.time}</span>
                          <span>•</span>
                          <span>{workout.duration} mins</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="rounded-full bg-zinc-200 px-2 py-0.5">
                            {workout.focus}
                          </span>
                          <span className="flex items-center gap-1">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                intensityColors[workout.intensity]
                              }`}
                            />
                            {workout.intensity}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onDeleteWorkout(day.key, workout.id);
                          }}
                          className="text-xs font-medium text-rose-500 hover:text-rose-600"
                        >
                          Remove
                        </button>
                      </div>
                    </button>
                  );
                  })
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
