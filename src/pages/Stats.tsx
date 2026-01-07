import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useWeeklyStats, usePRs } from '@/hooks/useStats';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export function Stats() {
  const { t } = useI18n();
  const [weekOffset, setWeekOffset] = useState(0);
  const weeklyStats = useWeeklyStats(weekOffset);
  const prs = usePRs();

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('stats')}</h1>
        <Select value={weekOffset.toString()} onValueChange={(v) => setWeekOffset(parseInt(v))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">{t('thisWeek')}</SelectItem>
            <SelectItem value="1">{t('lastWeek')}</SelectItem>
            <SelectItem value="2">2 {t('weeksAgo')}</SelectItem>
            <SelectItem value="3">3 {t('weeksAgo')}</SelectItem>
            <SelectItem value="4">4 {t('weeksAgo')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{t('weeklySessionCount')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{weeklyStats.sessionCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('weeklyTonnage')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {weeklyStats.tonnage.toLocaleString()} kg
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('weeklyCardioMinutes')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{weeklyStats.cardioMinutes}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('personalRecords')}</CardTitle>
          <CardDescription>Best performances per exercise</CardDescription>
        </CardHeader>
        <CardContent>
          {prs.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No PRs yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('exercises')}</TableHead>
                  <TableHead>{t('maxWeight')}</TableHead>
                  <TableHead>Reps</TableHead>
                  <TableHead>{t('estimated1RM')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prs.map((pr) => (
                  <TableRow key={pr.exerciseId}>
                    <TableCell className="font-medium">{pr.exerciseName}</TableCell>
                    <TableCell>{pr.maxWeight} {t('kg')}</TableCell>
                    <TableCell>{pr.maxWeightReps}</TableCell>
                    <TableCell>{pr.best1RM.toFixed(1)} {t('kg')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
