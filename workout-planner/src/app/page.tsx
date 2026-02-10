'use client';

import { useMemo } from "react";
import { Header } from "@/components/Header";
import { WeekStats } from "@/components/WeekStats";
import { WeeklySchedule } from "@/components/WeeklySchedule";
import { WorkoutDetail } from "@/components/WorkoutDetail";
import { WorkoutForm } from "@/components/WorkoutForm";
import { defaultPlan } from "@/lib/defaultPlan";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type {
  DayKey,
  ScheduledWorkout,
  WeeklyPlan,
  WorkoutDraft,
} from "@/lib/types";
import { nanoid } from "nanoid";

const STORAGE_KEY = "mobile-workout-planner-v1";

const createEmptyPlan = (): WeeklyPlan => ({
  monday: [],
  tuesday: [],
  wednesday: [],
  thursday: [],
  friday: [],
  saturday: [],
  sunday: [],
});

const normalizePlan = (plan: WeeklyPlan): WeeklyPlan => ({
  ...createEmptyPlan(),
  ...plan,
});

type PlannerState = {
  plan: WeeklyPlan;
  selectedId: string | null;
};

const getFirstWorkoutId = (plan: WeeklyPlan): string | null => {
  const workouts = Object.values(plan)
    .flat()
    .sort((a, b) => a.time.localeCompare(b.time));
  return workouts[0]?.id ?? null;
};

const defaultState: PlannerState = {
  plan: defaultPlan,
  selectedId: getFirstWorkoutId(defaultPlan),
};

const normalizeState = (state: PlannerState | WeeklyPlan): PlannerState => {
  if ("selectedId" in state) {
    const normalizedPlan = normalizePlan(state.plan);
    const workouts = Object.values(normalizedPlan).flat();
    const hasSelected = workouts.some(
      (workout) => workout.id === state.selectedId
    );
    const fallbackId = hasSelected ? state.selectedId : getFirstWorkoutId(normalizedPlan);
    return {
      plan: normalizedPlan,
      selectedId: fallbackId,
    };
  }

  const normalizedPlan = normalizePlan(state);
  return {
    plan: normalizedPlan,
    selectedId: getFirstWorkoutId(normalizedPlan),
  };
};

export default function Home() {
  const [state, setState] = useLocalStorage<PlannerState>(
    STORAGE_KEY,
    defaultState
  );
  const normalizedState = useMemo(() => normalizeState(state), [state]);
  const normalizedPlan = normalizedState.plan;
  const allWorkouts = useMemo(
    () => Object.values(normalizedPlan).flat(),
    [normalizedPlan]
  );
  const selectedWorkout: ScheduledWorkout | null = useMemo(() => {
    if (!normalizedState.selectedId) return allWorkouts[0] ?? null;
    return (
      allWorkouts.find(
        (workout) => workout.id === normalizedState.selectedId
      ) ?? allWorkouts[0] ?? null
    );
  }, [allWorkouts, normalizedState.selectedId]);

  const handleCreateWorkout = (day: DayKey, workout: WorkoutDraft) => {
    const newWorkout: ScheduledWorkout = {
      ...workout,
      id: nanoid(),
      exercises: workout.exercises.map((exercise) => ({
        ...exercise,
        id: nanoid(),
      })),
    };

    setState((prev) => {
      const base = normalizeState(prev);
      return {
        plan: {
          ...base.plan,
          [day]: [...base.plan[day], newWorkout],
        },
        selectedId: newWorkout.id,
      };
    });
  };

  const handleSelectWorkout = (workout: ScheduledWorkout) => {
    setState((prev) => {
      const base = normalizeState(prev);
      return {
        ...base,
        selectedId: workout.id,
      };
    });
  };

  const handleDeleteWorkout = (day: DayKey, workoutId: string) => {
    setState((prev) => {
      const base = normalizeState(prev);
      const updatedPlan = {
        ...base.plan,
        [day]: base.plan[day].filter((workout) => workout.id !== workoutId),
      };
      const updatedState: PlannerState = {
        plan: updatedPlan,
        selectedId:
          base.selectedId === workoutId
            ? getFirstWorkoutId(updatedPlan)
            : base.selectedId,
      };
      return normalizeState(updatedState);
    });
  };

  return (
    <div className="min-h-screen bg-transparent pb-16 pt-10">
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-10">
        <Header />
        <WeekStats plan={normalizedPlan} />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
          <WeeklySchedule
            plan={normalizedPlan}
            selectedId={selectedWorkout?.id ?? null}
            onSelectWorkout={handleSelectWorkout}
            onDeleteWorkout={handleDeleteWorkout}
          />
          <WorkoutDetail workout={selectedWorkout} />
        </div>
        <WorkoutForm onCreate={handleCreateWorkout} />
      </main>
    </div>
  );
}
