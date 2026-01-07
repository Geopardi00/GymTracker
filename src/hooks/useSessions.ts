import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { saveSession, updateSession, deleteSession, getSessionWithExercises } from '../db/helpers';
import type { Session } from '../types';

export function useSessions() {
  return useLiveQuery(() => db.sessions.orderBy('date').reverse().toArray(), []) || [];
}

export function useSession(id: number | undefined) {
  return useLiveQuery(async () => {
    if (!id) return null;
    return await getSessionWithExercises(id);
  }, [id]);
}

export function useSaveSession() {
  return saveSession;
}

export function useUpdateSession() {
  return updateSession;
}

export function useDeleteSession() {
  return deleteSession;
}
