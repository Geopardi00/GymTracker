import { Link, useNavigate } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { useTemplates, useDeleteTemplate } from '@/hooks/useTemplates';
import { useSaveSession } from '@/hooks/useSessions';
import { getTemplateWithExercises } from '@/db/helpers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Edit, Play } from 'lucide-react';
import { format } from 'date-fns';

export function Templates() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const templates = useTemplates();
  const deleteTemplate = useDeleteTemplate();
  const saveSession = useSaveSession();

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this template?')) {
      await deleteTemplate(id);
    }
  };

  const handleStartFromTemplate = async (templateId: number) => {
    const template = await getTemplateWithExercises(templateId);
    if (!template) return;

    const sessionData = {
      date: new Date(),
      durationMinutes: 60,
      feeling: 3 as const,
      notes: '',
    };

    const sessionExercises = template.exercises.map((exercise) => ({
      exerciseId: exercise.id!,
      sets: exercise.type === 'strength' ? [{ reps: 0, weightKg: 0 }] : undefined,
      cardio: exercise.type === 'cardio' ? { durationMinutes: 0, distanceKm: null } : undefined,
    }));

    const sessionId = await saveSession(sessionData, sessionExercises);
    navigate(`/sessions/${sessionId}`);
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('templates')}</h1>
        <Button asChild>
          <Link to="/templates/new">
            <Plus className="h-4 w-4 mr-2" />
            {t('newTemplate')}
          </Link>
        </Button>
      </div>

      {templates.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">{t('noTemplates')}</p>
            <Button asChild>
              <Link to="/templates/new">{t('newTemplate')}</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {templates.map((template) => (
            <Card key={template.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{template.name}</CardTitle>
                    <CardDescription>
                      Created {format(new Date(template.createdAt), 'PPP')}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStartFromTemplate(template.id!)}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {t('startFromTemplate')}
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <Link to={`/templates/${template.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(template.id!)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
