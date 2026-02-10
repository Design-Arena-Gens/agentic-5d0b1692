import { useState } from "react";
import { DAYS, FOCUS_OPTIONS, INTENSITY_OPTIONS } from "@/lib/constants";
import type {
  DayKey,
  Exercise,
  ScheduledWorkout,
  WorkoutDraft,
} from "@/lib/types";

type WorkoutFormProps = {
  onCreate: (day: DayKey, workout: WorkoutDraft) => void;
};

type ExerciseDraft = Omit<Exercise, "id">;

const createExerciseDraft = (): ExerciseDraft => ({
  name: "",
  sets: 3,
  reps: "10",
  equipment: "",
});

const createWorkoutDraft = (): WorkoutDraft => ({
  title: "",
  focus: FOCUS_OPTIONS[0],
  duration: 45,
  time: "07:00",
  intensity: "moderate",
  notes: "",
  exercises: [
    {
      name: "Warm-up Mobility",
      reps: "60 seconds",
      sets: 1,
      equipment: "",
    },
  ],
});

export function WorkoutForm({ onCreate }: WorkoutFormProps) {
  const [day, setDay] = useState<DayKey>("monday");
  const [workout, setWorkout] = useState<WorkoutDraft>(createWorkoutDraft());

  const handleAddExercise = () => {
    setWorkout((prev) => ({
      ...prev,
      exercises: [...prev.exercises, createExerciseDraft()],
    }));
  };

  const handleExerciseChange = (
    index: number,
    field: keyof ExerciseDraft,
    value: string
  ) => {
    setWorkout((prev) => {
      const updated = [...prev.exercises];
      if (field === "sets") {
        updated[index][field] = Number(value) || 0;
      } else {
        updated[index][field] = value;
      }
      return { ...prev, exercises: updated };
    });
  };

  const handleRemoveExercise = (index: number) => {
    setWorkout((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!workout.title.trim()) return;
    if (workout.exercises.length === 0) return;

    const draft: WorkoutDraft = {
      ...workout,
      exercises: workout.exercises.map((exercise) => ({
        ...exercise,
        name: exercise.name.trim(),
      })),
    };

    onCreate(day, draft);

    setWorkout(createWorkoutDraft());
    setDay("monday");
  };

  return (
    <section className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-[0_25px_50px_-25px_rgba(15,23,42,.4)]">
      <header className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">Plan Workout</h2>
          <p className="text-sm text-zinc-500">
            Fill the details to schedule a workout for the week.
          </p>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 text-sm text-zinc-600"
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1 rounded-2xl bg-zinc-50 p-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Day
            </span>
            <select
              className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={day}
              onChange={(event) => setDay(event.target.value as DayKey)}
            >
              {DAYS.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 rounded-2xl bg-zinc-50 p-3 sm:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Session Title
            </span>
            <input
              className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="e.g. Push Strength"
              value={workout.title}
              onChange={(event) =>
                setWorkout((prev) => ({ ...prev, title: event.target.value }))
              }
              required
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Focus
            </span>
            <select
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={workout.focus}
              onChange={(event) =>
                setWorkout((prev) => ({ ...prev, focus: event.target.value }))
              }
            >
              {FOCUS_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Intensity
            </span>
            <select
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={workout.intensity}
              onChange={(event) =>
                setWorkout((prev) => ({
                  ...prev,
                  intensity: event.target.value as ScheduledWorkout["intensity"],
                }))
              }
            >
              {INTENSITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Time
            </span>
            <input
              type="time"
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={workout.time}
              onChange={(event) =>
                setWorkout((prev) => ({ ...prev, time: event.target.value }))
              }
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Duration (min)
            </span>
            <input
              type="number"
              min={10}
              max={180}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={workout.duration}
              onChange={(event) =>
                setWorkout((prev) => ({
                  ...prev,
                  duration: Number(event.target.value) || 0,
                }))
              }
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Training Notes
          </span>
          <textarea
            rows={3}
            className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Pacing, tempo, or reminders..."
            value={workout.notes}
            onChange={(event) =>
              setWorkout((prev) => ({ ...prev, notes: event.target.value }))
            }
          />
        </label>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Exercises
            </h3>
            <button
              type="button"
              onClick={handleAddExercise}
              className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white shadow hover:bg-zinc-700"
            >
              Add Exercise
            </button>
          </div>

          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <div
                key={index}
                className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-700">
                    Exercise {index + 1}
                  </p>
                  {workout.exercises.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveExercise(index)}
                      className="text-xs font-semibold text-rose-500 hover:text-rose-600"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <label className="flex flex-col gap-1 sm:col-span-2">
                    <span className="text-[11px] uppercase tracking-wide text-zinc-400">
                      Name
                    </span>
                    <input
                      className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      placeholder="e.g. Bench Press"
                      value={exercise.name}
                      onChange={(event) =>
                        handleExerciseChange(index, "name", event.target.value)
                      }
                      required
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] uppercase tracking-wide text-zinc-400">
                      Sets
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      value={exercise.sets}
                      onChange={(event) =>
                        handleExerciseChange(index, "sets", event.target.value)
                      }
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] uppercase tracking-wide text-zinc-400">
                      Reps / Time
                    </span>
                    <input
                      className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                      placeholder="e.g. 8-10"
                      value={exercise.reps}
                      onChange={(event) =>
                        handleExerciseChange(index, "reps", event.target.value)
                      }
                    />
                  </label>
                </div>

                <label className="mt-3 flex flex-col gap-1">
                  <span className="text-[11px] uppercase tracking-wide text-zinc-400">
                    Equipment / Cues
                  </span>
                  <input
                    className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    placeholder="Optional note"
                    value={exercise.equipment || ""}
                    onChange={(event) =>
                      handleExerciseChange(index, "equipment", event.target.value)
                    }
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-blue-500/40"
        >
          Save to Schedule
        </button>
      </form>
    </section>
  );
}
