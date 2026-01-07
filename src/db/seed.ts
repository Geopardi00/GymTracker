import { db } from './database';
import type { Exercise } from '../types';
import { exerciseSeedData } from '../data/exercise_seed';

const CARDIO_KEYWORDS = [
  'row', 'rowing', 'erg', 'ski', 'stair', 'elliptical', 'treadmill', 'run', 'cycling', 'bike',
  'jump', 'rope', 'sled', 'push', 'pull', 'battle', 'ropes', 'assault'
];

function isCardio(exerciseName: string): boolean {
  const lower = exerciseName.toLowerCase();
  return CARDIO_KEYWORDS.some(keyword => lower.includes(keyword));
}

export async function seedExercises(): Promise<void> {
  const count = await db.exercises.count();
  if (count > 0) {
    console.log('Exercises already seeded');
    return;
  }

  try {
    const exercises: Omit<Exercise, 'id'>[] = exerciseSeedData.map((item) => {
      const type: 'strength' | 'cardio' = isCardio(item.nameEn) ? 'cardio' : 'strength';
      return {
        nameEn: item.nameEn,
        nameFi: item.nameFi,
        type,
      };
    });

    await db.exercises.bulkAdd(exercises);
    console.log(`Seeded ${exercises.length} exercises`);
  } catch (error) {
    console.error('Error seeding exercises:', error);
    throw error;
  }
}
