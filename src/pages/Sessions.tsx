import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { useSessions, useDeleteSession } from '@/hooks/useSessions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Edit, FileText } from 'lucide-react';
import { format } from 'date-fns';

export function Sessions() {
  const { t } = useI18n();
  const sessions = useSessions();
  const deleteSession = useDeleteSession();

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this session?')) {
      await deleteSession(id);
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('sessions')}</h1>
        <Button asChild>
          <Link to="/sessions/new">
            <Plus className="h-4 w-4 mr-2" />
            {t('newSession')}
          </Link>
        </Button>
      </div>

      {sessions.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">{t('noSessions')}</p>
            <Button asChild>
              <Link to="/sessions/new">{t('newSession')}</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {sessions.map((session) => (
            <Card key={session.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{format(new Date(session.date), 'PPP')}</CardTitle>
                    <CardDescription>
                      {session.durationMinutes} {t('minutes')} • {t('feeling')}: {session.feeling}/5
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <Link to={`/sessions/${session.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <Link to={`/templates/new?fromSession=${session.id}`}>
                        <FileText className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(session.id!)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              {session.notes && (
                <CardContent>
                  <p className="text-sm text-muted-foreground">{session.notes}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
