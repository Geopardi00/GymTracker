export type ExerciseType = 'strength' | 'cardio';

export interface Exercise {
  id?: number;
  nameEn: string;
  nameFi: string;
  type: ExerciseType;
}

export interface Session {
  id?: number;
  date: Date;
  durationMinutes: number;
  feeling: 1 | 2 | 3 | 4 | 5;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SessionExercise {
  id?: number;
  sessionId: number;
  exerciseId: number;
  order: number;
}

export interface Set {
  id?: number;
  sessionExerciseId: number;
  reps: number;
  weightKg: number;
  order: number;
}

export interface CardioEntry {
  id?: number;
  sessionExerciseId: number;
  durationMinutes: number;
  distanceKm: number | null;
}

export interface Template {
  id?: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateExercise {
  id?: number;
  templateId: number;
  exerciseId: number;
  order: number;
}
