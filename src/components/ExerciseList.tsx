import { useI18n } from '@/lib/i18n';
import type { Exercise, Set, CardioEntry } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { SetsTable } from './SetsTable';
import { CardioEntry as CardioEntryComponent } from './CardioEntry';
import { Trash2, GripVertical } from 'lucide-react';

interface ExerciseListItem {
  exercise: Exercise;
  sets?: Set[];
  cardio?: CardioEntry | null;
  sessionExerciseId?: number;
}

interface ExerciseListProps {
  items: ExerciseListItem[];
  onChange: (items: ExerciseListItem[]) => void;
  onRemove: (index: number) => void;
}

export function ExerciseList({ items, onChange, onRemove }: ExerciseListProps) {
  const { t, language } = useI18n();

  const updateItem = (index: number, updates: Partial<ExerciseListItem>) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], ...updates };
    onChange(newItems);
  };

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">{t('noExercises')}</p>
      ) : (
        items.map((item, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {language === 'fi' ? item.exercise.nameFi : item.exercise.nameEn}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemove(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {item.exercise.type === 'strength' && item.sets && (
                <SetsTable
                  sets={item.sets}
                  onChange={(sets) => updateItem(index, { sets })}
                />
              )}
              {item.exercise.type === 'cardio' && (
                <CardioEntryComponent
                  cardio={item.cardio || null}
                  onChange={(cardio) =>
                    updateItem(index, {
                      cardio: {
                        id: item.cardio?.id,
                        sessionExerciseId: item.sessionExerciseId || 0,
                        ...cardio,
                      },
                    })
                  }
                />
              )}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
