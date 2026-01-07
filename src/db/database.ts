import Dexie, { Table } from 'dexie';
import type { Exercise, Session, SessionExercise, Set, CardioEntry, Template, TemplateExercise } from '../types';

export class GymTrackerDB extends Dexie {
  exercises!: Table<Exercise, number>;
  sessions!: Table<Session, number>;
  session_exercises!: Table<SessionExercise, number>;
  sets!: Table<Set, number>;
  cardio_entries!: Table<CardioEntry, number>;
  templates!: Table<Template, number>;
  template_exercises!: Table<TemplateExercise, number>;

  constructor() {
    super('GymTrackerDB');
    
    this.version(1).stores({
      exercises: '++id, nameEn, nameFi, type',
      sessions: '++id, date, createdAt, updatedAt',
      session_exercises: '++id, sessionId, exerciseId, order',
      sets: '++id, sessionExerciseId, order',
      cardio_entries: '++id, sessionExerciseId',
      templates: '++id, name, createdAt, updatedAt',
      template_exercises: '++id, templateId, exerciseId, order',
    });
  }
}

export const db = new GymTrackerDB();
