import { db } from './database';
import type { Session, SessionExercise, Set, CardioEntry, Exercise, Template, TemplateExercise } from '../types';

// Session helpers
export async function saveSession(session: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>, sessionExercises: Array<{
  exerciseId: number;
  sets?: Array<Omit<Set, 'id' | 'sessionExerciseId' | 'order'>>;
  cardio?: Omit<CardioEntry, 'id' | 'sessionExerciseId'>;
}>): Promise<number> {
  return await db.transaction('rw', db.sessions, db.session_exercises, db.sets, db.cardio_entries, async () => {
    const now = new Date();
    const sessionId = await db.sessions.add({
      ...session,
      createdAt: now,
      updatedAt: now,
    } as Session);

    for (let i = 0; i < sessionExercises.length; i++) {
      const se = sessionExercises[i];
      const sessionExerciseId = await db.session_exercises.add({
        sessionId,
        exerciseId: se.exerciseId,
        order: i,
      } as SessionExercise);

      if (se.sets) {
        for (let j = 0; j < se.sets.length; j++) {
          await db.sets.add({
            ...se.sets[j],
            sessionExerciseId,
            order: j,
          } as Set);
        }
      }

      if (se.cardio) {
        await db.cardio_entries.add({
          ...se.cardio,
          sessionExerciseId,
        } as CardioEntry);
      }
    }

    return sessionId;
  });
}

export async function updateSession(
  sessionId: number,
  session: Partial<Omit<Session, 'id' | 'createdAt'>>,
  sessionExercises?: Array<{
    exerciseId: number;
    sets?: Array<Omit<Set, 'id' | 'sessionExerciseId' | 'order'>>;
    cardio?: Omit<CardioEntry, 'id' | 'sessionExerciseId'>;
  }>
): Promise<void> {
  return await db.transaction('rw', db.sessions, db.session_exercises, db.sets, db.cardio_entries, async () => {
    await db.sessions.update(sessionId, {
      ...session,
      updatedAt: new Date(),
    });

    if (sessionExercises) {
      // Delete existing exercises, sets, and cardio entries
      const existingSessionExercises = await db.session_exercises.where('sessionId').equals(sessionId).toArray();
      for (const se of existingSessionExercises) {
        await db.sets.where('sessionExerciseId').equals(se.id!).delete();
        await db.cardio_entries.where('sessionExerciseId').equals(se.id!).delete();
      }
      await db.session_exercises.where('sessionId').equals(sessionId).delete();

      // Add new exercises
      for (let i = 0; i < sessionExercises.length; i++) {
        const se = sessionExercises[i];
        const sessionExerciseId = await db.session_exercises.add({
          sessionId,
          exerciseId: se.exerciseId,
          order: i,
        } as SessionExercise);

        if (se.sets) {
          for (let j = 0; j < se.sets.length; j++) {
            await db.sets.add({
              ...se.sets[j],
              sessionExerciseId,
              order: j,
            } as Set);
          }
        }

        if (se.cardio) {
          await db.cardio_entries.add({
            ...se.cardio,
            sessionExerciseId,
          } as CardioEntry);
        }
      }
    }
  });
}

export async function deleteSession(sessionId: number): Promise<void> {
  return await db.transaction('rw', db.sessions, db.session_exercises, db.sets, db.cardio_entries, async () => {
    const sessionExercises = await db.session_exercises.where('sessionId').equals(sessionId).toArray();
    for (const se of sessionExercises) {
      await db.sets.where('sessionExerciseId').equals(se.id!).delete();
      await db.cardio_entries.where('sessionExerciseId').equals(se.id!).delete();
    }
    await db.session_exercises.where('sessionId').equals(sessionId).delete();
    await db.sessions.delete(sessionId);
  });
}

export async function getSessionWithExercises(sessionId: number) {
  const session = await db.sessions.get(sessionId);
  if (!session) return null;

  const sessionExercises = await db.session_exercises
    .where('sessionId')
    .equals(sessionId)
    .sortBy('order');

  const exercises = await Promise.all(
    sessionExercises.map(async (se) => {
      const exercise = await db.exercises.get(se.exerciseId);
      const sets = await db.sets.where('sessionExerciseId').equals(se.id!).sortBy('order');
      const cardio = await db.cardio_entries.where('sessionExerciseId').equals(se.id!).first();
      return {
        sessionExercise: se,
        exercise,
        sets,
        cardio: cardio || null,
      };
    })
  );

  return { session, exercises };
}

// Template helpers
export async function saveTemplate(template: Omit<Template, 'id' | 'createdAt' | 'updatedAt'>, exerciseIds: number[]): Promise<number> {
  return await db.transaction('rw', db.templates, db.template_exercises, async () => {
    const now = new Date();
    const templateId = await db.templates.add({
      ...template,
      createdAt: now,
      updatedAt: now,
    } as Template);

    for (let i = 0; i < exerciseIds.length; i++) {
      await db.template_exercises.add({
        templateId,
        exerciseId: exerciseIds[i],
        order: i,
      } as TemplateExercise);
    }

    return templateId;
  });
}

export async function updateTemplate(
  templateId: number,
  template: Partial<Omit<Template, 'id' | 'createdAt'>>,
  exerciseIds?: number[]
): Promise<void> {
  return await db.transaction('rw', db.templates, db.template_exercises, async () => {
    await db.templates.update(templateId, {
      ...template,
      updatedAt: new Date(),
    });

    if (exerciseIds) {
      await db.template_exercises.where('templateId').equals(templateId).delete();
      for (let i = 0; i < exerciseIds.length; i++) {
        await db.template_exercises.add({
          templateId,
          exerciseId: exerciseIds[i],
          order: i,
        } as TemplateExercise);
      }
    }
  });
}

export async function deleteTemplate(templateId: number): Promise<void> {
  return await db.transaction('rw', db.templates, db.template_exercises, async () => {
    await db.template_exercises.where('templateId').equals(templateId).delete();
    await db.templates.delete(templateId);
  });
}

export async function getTemplateWithExercises(templateId: number) {
  const template = await db.templates.get(templateId);
  if (!template) return null;

  const templateExercises = await db.template_exercises
    .where('templateId')
    .equals(templateId)
    .sortBy('order');

  const exercises = await Promise.all(
    templateExercises.map(async (te) => {
      const exercise = await db.exercises.get(te.exerciseId);
      return exercise;
    })
  );

  return { template, exercises: exercises.filter(Boolean) as Exercise[] };
}
