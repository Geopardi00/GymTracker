import { useState } from 'react';
import { useExercises } from '@/hooks/useExercises';
import { useI18n } from '@/lib/i18n';
import type { Exercise, ExerciseType } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Card, CardContent } from './ui/card';

interface ExerciseSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (exercise: Exercise) => void;
}

export function ExerciseSelector({ open, onOpenChange, onSelect }: ExerciseSelectorProps) {
  const { t, language } = useI18n();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ExerciseType | 'all'>('all');
  const exercises = useExercises(search, typeFilter === 'all' ? undefined : typeFilter);

  const handleSelect = (exercise: Exercise) => {
    onSelect(exercise);
    onOpenChange(false);
    setSearch('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('addExercise')}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder={t('search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as any)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('all')}</SelectItem>
                <SelectItem value="strength">{t('strength')}</SelectItem>
                <SelectItem value="cardio">{t('cardio')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2 max-h-[400px] overflow-y-auto">
            {exercises.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">{t('noExercises')}</p>
            ) : (
              exercises.map((exercise) => (
                <Card
                  key={exercise.id}
                  className="cursor-pointer hover:bg-accent transition-colors"
                  onClick={() => handleSelect(exercise)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">
                          {language === 'fi' ? exercise.nameFi : exercise.nameEn}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {t(exercise.type)}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        {t('select')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
