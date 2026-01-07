import { useI18n } from '@/lib/i18n';
import { db } from '@/db/database';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Upload } from 'lucide-react';

export function Settings() {
  const { t } = useI18n();

  const exportBackup = async () => {
    const sessions = await db.sessions.toArray();
    const sessionExercises = await db.session_exercises.toArray();
    const sets = await db.sets.toArray();
    const cardioEntries = await db.cardio_entries.toArray();
    const exercises = await db.exercises.toArray();
    const templates = await db.templates.toArray();
    const templateExercises = await db.template_exercises.toArray();

    const backup = {
      sessions,
      sessionExercises,
      sets,
      cardioEntries,
      exercises,
      templates,
      templateExercises,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mgt-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      if (!confirm('This will replace all your data. Are you sure?')) {
        return;
      }

      const text = await file.text();
      const backup = JSON.parse(text);

      await db.transaction('rw', db.sessions, db.session_exercises, db.sets, db.cardio_entries, db.templates, db.template_exercises, async () => {
        await db.sessions.clear();
        await db.session_exercises.clear();
        await db.sets.clear();
        await db.cardio_entries.clear();
        await db.templates.clear();
        await db.template_exercises.clear();

        await db.sessions.bulkAdd(backup.sessions || []);
        await db.session_exercises.bulkAdd(backup.sessionExercises || []);
        await db.sets.bulkAdd(backup.sets || []);
        await db.cardio_entries.bulkAdd(backup.cardioEntries || []);
        await db.templates.bulkAdd(backup.templates || []);
        await db.template_exercises.bulkAdd(backup.templateExercises || []);
      });

      alert('Backup imported successfully!');
    };
    input.click();
  };

  const exportCSV = async () => {
    const sessions = await db.sessions.toArray();
    const sessionExercises = await db.session_exercises.toArray();
    const sets = await db.sets.toArray();
    const cardioEntries = await db.cardio_entries.toArray();

    // Sessions CSV
    const sessionsCSV = [
      ['id', 'date', 'durationMinutes', 'feeling', 'notes', 'createdAt', 'updatedAt'],
      ...sessions.map((s) => [
        s.id,
        s.date,
        s.durationMinutes,
        s.feeling,
        s.notes,
        s.createdAt,
        s.updatedAt,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    // Sets CSV
    const setsCSV = [
      ['id', 'sessionExerciseId', 'reps', 'weightKg', 'order'],
      ...sets.map((s) => [s.id, s.sessionExerciseId, s.reps, s.weightKg, s.order]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    // Cardio CSV
    const cardioCSV = [
      ['id', 'sessionExerciseId', 'durationMinutes', 'distanceKm'],
      ...cardioEntries.map((c) => [
        c.id,
        c.sessionExerciseId,
        c.durationMinutes,
        c.distanceKm,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const download = (content: string, filename: string) => {
      const blob = new Blob([content], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    };

    download(sessionsCSV, 'sessions.csv');
    setTimeout(() => download(setsCSV, 'sets.csv'), 100);
    setTimeout(() => download(cardioCSV, 'cardio.csv'), 200);
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <h1 className="text-3xl font-bold">{t('settings')}</h1>

      <Card>
        <CardHeader>
          <CardTitle>{t('exportBackup')}</CardTitle>
          <CardDescription>Export all your data as JSON backup</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={exportBackup}>
            <Download className="h-4 w-4 mr-2" />
            {t('exportBackup')}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('importBackup')}</CardTitle>
          <CardDescription>Import data from JSON backup (will replace all current data)</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" onClick={importBackup}>
            <Upload className="h-4 w-4 mr-2" />
            {t('importBackup')}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('exportCSV')}</CardTitle>
          <CardDescription>Export sessions, sets, and cardio data as CSV files</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={exportCSV}>
            <Download className="h-4 w-4 mr-2" />
            {t('exportCSV')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
