import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { saveTemplate, updateTemplate, deleteTemplate, getTemplateWithExercises } from '../db/helpers';

export function useTemplates() {
  return useLiveQuery(() => db.templates.orderBy('updatedAt').reverse().toArray(), []) || [];
}

export function useTemplate(id: number | undefined) {
  return useLiveQuery(async () => {
    if (!id) return null;
    return await getTemplateWithExercises(id);
  }, [id]);
}

export function useSaveTemplate() {
  return saveTemplate;
}

export function useUpdateTemplate() {
  return updateTemplate;
}

export function useDeleteTemplate() {
  return deleteTemplate;
}
