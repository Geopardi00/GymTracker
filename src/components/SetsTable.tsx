import { useI18n } from '@/lib/i18n';
import type { Set } from '@/types';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Trash2, Copy } from 'lucide-react';

interface SetsTableProps {
  sets: Set[];
  onChange: (sets: Set[]) => void;
}

export function SetsTable({ sets, onChange }: SetsTableProps) {
  const { t } = useI18n();

  const updateSet = (index: number, field: 'reps' | 'weightKg', value: number) => {
    const newSets = [...sets];
    newSets[index] = { ...newSets[index], [field]: value };
    onChange(newSets);
  };

  const addSet = () => {
    const lastSet = sets[sets.length - 1];
    const newSet: Set = {
      id: undefined,
      sessionExerciseId: lastSet?.sessionExerciseId || 0,
      reps: lastSet?.reps || 0,
      weightKg: lastSet?.weightKg || 0,
      order: sets.length,
    };
    onChange([...sets, newSet]);
  };

  const duplicateLast = () => {
    if (sets.length === 0) {
      addSet();
      return;
    }
    const lastSet = sets[sets.length - 1];
    const newSet: Set = {
      id: undefined,
      sessionExerciseId: lastSet.sessionExerciseId,
      reps: lastSet.reps,
      weightKg: lastSet.weightKg,
      order: sets.length,
    };
    onChange([...sets, newSet]);
  };

  const removeSet = (index: number) => {
    const newSets = sets.filter((_, i) => i !== index);
    onChange(newSets.map((s, i) => ({ ...s, order: i })));
  };

  return (
    <div className="space-y-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">#</TableHead>
            <TableHead>{t('reps')}</TableHead>
            <TableHead>{t('weight')} ({t('kg')})</TableHead>
            <TableHead className="w-[100px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sets.map((set, index) => (
            <TableRow key={index}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={set.reps || ''}
                  onChange={(e) => updateSet(index, 'reps', parseInt(e.target.value) || 0)}
                  className="w-20"
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  step="0.5"
                  value={set.weightKg || ''}
                  onChange={(e) => updateSet(index, 'weightKg', parseFloat(e.target.value) || 0)}
                  className="w-24"
                />
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSet(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex gap-2">
        <Button variant="outline" onClick={addSet}>
          {t('addSet')}
        </Button>
        <Button variant="outline" onClick={duplicateLast} disabled={sets.length === 0}>
          <Copy className="h-4 w-4 mr-2" />
          {t('duplicateLast')}
        </Button>
      </div>
    </div>
  );
}
