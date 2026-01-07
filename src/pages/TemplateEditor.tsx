import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { useTemplate, useSaveTemplate, useUpdateTemplate } from '@/hooks/useTemplates';
import { getSessionWithExercises } from '@/db/helpers';
import type { Exercise } from '@/types';
import { ExerciseSelector } from '@/components/ExerciseSelector';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';

export function TemplateEditor() {
  const { id } = useParams<{ id?: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language } = useI18n();
  const saveTemplate = useSaveTemplate();
  const updateTemplate = useUpdateTemplate();
  const existingTemplate = useTemplate(id ? parseInt(id) : undefined);
  const sessionId = new URLSearchParams(location.search).get('fromSession');

  const [name, setName] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseSelectorOpen, setExerciseSelectorOpen] = useState(false);

  useEffect(() => {
    if (existingTemplate) {
      setName(existingTemplate.template.name);
      setExercises(existingTemplate.exercises);
    } else if (sessionId) {
      // Create from session
      getSessionWithExercises(parseInt(sessionId)).then((session) => {
        if (session) {
          setName(`Template from ${new Date(session.session.date).toLocaleDateString()}`);
          setExercises(session.exercises.map((ex) => ex.exercise!).filter(Boolean) as Exercise[]);
        }
      });
    }
  }, [existingTemplate, sessionId]);

  const handleAddExercise = (exercise: Exercise) => {
    setExercises([...exercises, exercise]);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      alert('Please enter a template name');
      return;
    }

    const exerciseIds = exercises.map((ex) => ex.id!);
    if (id) {
      await updateTemplate(parseInt(id), { name }, exerciseIds);
    } else {
      await saveTemplate({ name }, exerciseIds);
    }
    navigate('/templates');
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{id ? t('editTemplate') : t('newTemplate')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>{t('name')}</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Template name"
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
          {exercises.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">{t('noExercises')}</p>
          ) : (
            <div className="space-y-2">
              {exercises.map((exercise, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded"
                >
                  <span>
                    {language === 'fi' ? exercise.nameFi : exercise.nameEn}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setExercises(exercises.filter((_, i) => i !== index))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={() => navigate('/templates')}>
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
