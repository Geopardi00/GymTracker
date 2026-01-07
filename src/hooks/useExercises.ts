import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import type { Exercise, ExerciseType } from '../types';

export function useExercises(search?: string, type?: ExerciseType) {
  return useLiveQuery(async () => {
    let query = db.exercises.toCollection();

    if (type) {
      query = query.filter(ex => ex.type === type);
    }

    const exercises = await query.toArray();

    if (search) {
      const searchLower = search.toLowerCase();
      return exercises.filter(
        ex =>
          ex.nameEn.toLowerCase().includes(searchLower) ||
          ex.nameFi.toLowerCase().includes(searchLower)
      );
    }

    return exercises;
  }, [search, type]) || [];
}

export function useExercise(id: number | undefined) {
  return useLiveQuery(async () => {
    if (!id) return undefined;
    return await db.exercises.get(id);
  }, [id]);
}
