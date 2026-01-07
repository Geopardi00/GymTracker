import { useI18n } from '@/lib/i18n';
import type { CardioEntry as CardioEntryType } from '@/types';
import { Label } from './ui/label';
import { Input } from './ui/input';

interface CardioEntryProps {
  cardio: CardioEntryType | null;
  onChange: (cardio: Omit<CardioEntryType, 'id' | 'sessionExerciseId'>) => void;
}

export function CardioEntry({ cardio, onChange }: CardioEntryProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>{t('duration')} ({t('minutes')})</Label>
        <Input
          type="number"
          value={cardio?.durationMinutes || ''}
          onChange={(e) =>
            onChange({
              durationMinutes: parseInt(e.target.value) || 0,
              distanceKm: cardio?.distanceKm || null,
            })
          }
        />
      </div>
      <div className="space-y-2">
        <Label>{t('distance')} ({t('km')}) {t('optional')}</Label>
        <Input
          type="number"
          step="0.1"
          value={cardio?.distanceKm || ''}
          onChange={(e) =>
            onChange({
              durationMinutes: cardio?.durationMinutes || 0,
              distanceKm: e.target.value ? parseFloat(e.target.value) : null,
            })
          }
          placeholder={t('optional')}
        />
      </div>
    </div>
  );
}
