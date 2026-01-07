import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { useSaveSession, useUpdateSession, useSession } from '@/hooks/useSessions';
import { useExercises } from '@/hooks/useExercises';
import type { Exercise, Session, Set, CardioEntry } from '@/types';
import { ExerciseSelector } from './ExerciseSelector';
import { ExerciseList } from './ExerciseList';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface SessionEditorProps {
  sessionId?: number;
}

interface ExerciseListItem {
  exercise: Exercise;
  sets?: Set[];
  cardio?: CardioEntry | null;
  sessionExerciseId?: number;
}

export function SessionEditor({ sessionId }: SessionEditorProps) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const saveSession = useSaveSession();
  const updateSession = useUpdateSession();
  const existingSession = useSession(sessionId);

  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [feeling, setFeeling] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [notes, setNotes] = useState('');
  const [exerciseItems, setExerciseItems] = useState<ExerciseListItem[]>([]);
  const [exerciseSelectorOpen, setExerciseSelectorOpen] = useState(false);

  useEffect(() => {
    if (existingSession) {
      const session = existingSession.session;
      setDate(new Date(session.date).toISOString().slice(0, 16));
      setDurationMinutes(session.durationMinutes);
      setFeeling(session.feeling);
      setNotes(session.notes);

      const items: ExerciseListItem[] = existingSession.exercises.map((ex) => ({
        exercise: ex.exercise!,
        sets: ex.sets,
        cardio: ex.cardio,
        sessionExerciseId: ex.sessionExercise.id,
      }));
      setExerciseItems(items);
    }
  }, [existingSession]);

  const handleAddExercise = (exercise: Exercise) => {
    const newItem: ExerciseListItem = {
      exercise,
      sets: exercise.type === 'strength' ? [{ id: undefined, sessionExerciseId: 0, reps: 0, weightKg: 0, order: 0 }] : undefined,
      cardio: exercise.type === 'cardio' ? { id: undefined, sessionExerciseId: 0, durationMinutes: 0, distanceKm: null } : undefined,
    };
    setExerciseItems([...exerciseItems, newItem]);
  };

  const handleSave = async () => {
    const sessionData = {
      date: new Date(date),
      durationMinutes,
      feeling,
      notes,
    };

    const sessionExercises = exerciseItems.map((item) => ({
      exerciseId: item.exercise.id!,
      sets: item.exercise.type === 'strength' ? item.sets?.map((s) => ({
        reps: s.reps,
        weightKg: s.weightKg,
      })) : undefined,
      cardio: item.exercise.type === 'cardio' && item.cardio ? {
        durationMinutes: item.cardio.durationMinutes,
        distanceKm: item.cardio.distanceKm,
      } : undefined,
    }));

    if (sessionId) {
      await updateSession(sessionId, sessionData, sessionExercises);
    } else {
      await saveSession(sessionData, sessionExercises);
    }
    navigate('/sessions');
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{sessionId ? t('editSession') : t('newSession')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>{t('date')}</Label>
            <Input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('duration')} ({t('minutes')})</Label>
            <Input
              type="number"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('feeling')}</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <Button
                  key={value}
                  variant={feeling === value ? 'default' : 'outline'}
                  onClick={() => setFeeling(value as 1 | 2 | 3 | 4 | 5)}
                >
                  {value}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>{t('notes')}</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{t('exercises')}</CardTitle>
            <Button onClick={() => setExerciseSelectorOpen(true)}>
              {t('addExercise')}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ExerciseList
            items={exerciseItems}
            onChange={setExerciseItems}
            onRemove={(index) => setExerciseItems(exerciseItems.filter((_, i) => i !== index))}
          />
        </CardContent>
      </Card>

      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={() => navigate('/sessions')}>
          {t('cancel')}
        </Button>
        <Button onClick={handleSave}>
          {t('save')}
        </Button>
      </div>

      <ExerciseSelector
        open={exerciseSelectorOpen}
        onOpenChange={setExerciseSelectorOpen}
        onSelect={handleAddExercise}
      />
    </div>
  );
}
