import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { startOfWeek, endOfWeek, subWeeks } from 'date-fns';

interface WeeklyStats {
  sessionCount: number;
  tonnage: number;
  cardioMinutes: number;
}

interface PR {
  exerciseId: number;
  exerciseName: string;
  maxWeight: number;
  maxWeightReps: number;
  best1RM: number;
}

export function useWeeklyStats(weekOffset: number = 0): WeeklyStats {
  return useLiveQuery(async () => {
    const now = new Date();
    const weekStart = startOfWeek(subWeeks(now, weekOffset), { weekStartsOn: 1 });
    const weekEnd = endOfWeek(subWeeks(now, weekOffset), { weekStartsOn: 1 });

    const sessions = await db.sessions
      .where('date')
      .between(weekStart, weekEnd, true, true)
      .toArray();

    const sessionIds = sessions.map(s => s.id!);
    const sessionExercises = await db.session_exercises
      .where('sessionId')
      .anyOf(sessionIds)
      .toArray();

    let tonnage = 0;
    let cardioMinutes = 0;

    for (const se of sessionExercises) {
      const exercise = await db.exercises.get(se.exerciseId);
      if (!exercise) continue;

      if (exercise.type === 'strength') {
        const sets = await db.sets.where('sessionExerciseId').equals(se.id!).toArray();
        for (const set of sets) {
          tonnage += set.reps * set.weightKg;
        }
      } else {
        const cardio = await db.cardio_entries.where('sessionExerciseId').equals(se.id!).first();
        if (cardio) {
          cardioMinutes += cardio.durationMinutes;
        }
      }
    }

    return {
      sessionCount: sessions.length,
      tonnage,
      cardioMinutes,
    };
  }, [weekOffset]) || { sessionCount: 0, tonnage: 0, cardioMinutes: 0 };
}

export function usePRs(): PR[] {
  return useLiveQuery(async () => {
    const exercises = await db.exercises.where('type').equals('strength').toArray();
    const prs: PR[] = [];

    for (const exercise of exercises) {
      const sessionExercises = await db.session_exercises
        .where('exerciseId')
        .equals(exercise.id!)
        .toArray();

      let maxWeight = 0;
      let maxWeightReps = 0;
      let best1RM = 0;

      for (const se of sessionExercises) {
        const sets = await db.sets.where('sessionExerciseId').equals(se.id!).toArray();
        for (const set of sets) {
          if (set.weightKg > maxWeight) {
            maxWeight = set.weightKg;
            maxWeightReps = set.reps;
          }
          // Epley formula: w * (1 + reps/30)
          const estimated1RM = set.weightKg * (1 + set.reps / 30);
          if (estimated1RM > best1RM) {
            best1RM = estimated1RM;
          }
        }
      }

      if (maxWeight > 0) {
        prs.push({
          exerciseId: exercise.id!,
          exerciseName: exercise.nameEn,
          maxWeight,
          maxWeightReps,
          best1RM,
        });
      }
    }

    return prs.sort((a, b) => b.best1RM - a.best1RM);
  }, []) || [];
}
