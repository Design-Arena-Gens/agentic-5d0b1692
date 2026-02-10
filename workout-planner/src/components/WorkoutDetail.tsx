import { ScheduledWorkout } from "@/lib/types";

type WorkoutDetailProps = {
  workout: ScheduledWorkout | null;
};

export function WorkoutDetail({ workout }: WorkoutDetailProps) {
  if (!workout) {
    return (
      <section className="rounded-3xl border border-dashed border-zinc-200 bg-gradient-to-br from-white via-zinc-50 to-white p-6 text-center text-sm text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
        Select a workout from your schedule to view the details and exercises.
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-3xl border border-zinc-100 bg-white p-6 shadow-[0_25px_50px_-25px_rgba(15,23,42,0.4)]">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-zinc-900">
          {workout.title}
        </h2>
        <p className="text-sm text-zinc-500">{workout.focus}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm text-zinc-600">
        <div className="rounded-2xl bg-zinc-50 p-3">
          <p className="text-xs uppercase tracking-wide text-zinc-400">
            Time
          </p>
          <p className="font-medium text-zinc-800">{workout.time}</p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-3">
          <p className="text-xs uppercase tracking-wide text-zinc-400">
            Duration
          </p>
          <p className="font-medium text-zinc-800">
            {workout.duration} minutes
          </p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-3">
          <p className="text-xs uppercase tracking-wide text-zinc-400">
            Intensity
          </p>
          <p className="font-medium capitalize text-zinc-800">
            {workout.intensity}
          </p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-3">
          <p className="text-xs uppercase tracking-wide text-zinc-400">
            Exercises
          </p>
          <p className="font-medium text-zinc-800">
            {workout.exercises.length}
          </p>
        </div>
      </div>

      {workout.notes ? (
        <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4 text-sm text-zinc-600">
          <p className="text-xs uppercase tracking-wide text-zinc-400">Notes</p>
          <p className="mt-1">{workout.notes}</p>
        </div>
      ) : null}

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Exercises
        </h3>
        <ul className="mt-3 space-y-3">
          {workout.exercises.map((exercise) => (
            <li
              key={exercise.id}
              className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-zinc-50 via-white to-zinc-50 p-3 text-sm text-zinc-600"
            >
              <div>
                <p className="font-medium text-zinc-800">{exercise.name}</p>
                <p className="text-xs text-zinc-400">
                  {exercise.sets} sets • {exercise.reps}
                  {exercise.equipment ? ` • ${exercise.equipment}` : ""}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
