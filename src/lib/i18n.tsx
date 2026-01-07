import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'fi';

interface Translations {
  [key: string]: {
    en: string;
    fi: string;
  };
}

const translations: Translations = {
  appName: { en: "Maza's GymTracker", fi: "Mazan GymTracker" },
  appNameShort: { en: 'MGT', fi: 'MGT' },
  sessions: { en: 'Sessions', fi: 'Harjoitukset' },
  templates: { en: 'Templates', fi: 'Mallit' },
  stats: { en: 'Stats', fi: 'Tilastot' },
  settings: { en: 'Settings', fi: 'Asetukset' },
  home: { en: 'Home', fi: 'Koti' },
  newSession: { en: 'New Session', fi: 'Uusi harjoitus' },
  editSession: { en: 'Edit Session', fi: 'Muokkaa harjoitusta' },
  newTemplate: { en: 'New Template', fi: 'Uusi malli' },
  editTemplate: { en: 'Edit Template', fi: 'Muokkaa mallia' },
  exercises: { en: 'Exercises', fi: 'Liikkeet' },
  date: { en: 'Date', fi: 'Päivämäärä' },
  duration: { en: 'Duration', fi: 'Kesto' },
  minutes: { en: 'minutes', fi: 'minuuttia' },
  feeling: { en: 'Feeling', fi: 'Tunne' },
  notes: { en: 'Notes', fi: 'Muistiinpanot' },
  save: { en: 'Save', fi: 'Tallenna' },
  cancel: { en: 'Cancel', fi: 'Peruuta' },
  delete: { en: 'Delete', fi: 'Poista' },
  addExercise: { en: 'Add Exercise', fi: 'Lisää liike' },
  search: { en: 'Search', fi: 'Hae' },
  strength: { en: 'Strength', fi: 'Voima' },
  cardio: { en: 'Cardio', fi: 'Kardio' },
  all: { en: 'All', fi: 'Kaikki' },
  reps: { en: 'Reps', fi: 'Toistot' },
  weight: { en: 'Weight', fi: 'Paino' },
  kg: { en: 'kg', fi: 'kg' },
  distance: { en: 'Distance', fi: 'Matka' },
  km: { en: 'km', fi: 'km' },
  sets: { en: 'Sets', fi: 'Sarjat' },
  addSet: { en: 'Add Set', fi: 'Lisää sarja' },
  duplicateLast: { en: 'Duplicate Last', fi: 'Kopioi viimeinen' },
  reorder: { en: 'Reorder', fi: 'Järjestä' },
  createFromSession: { en: 'Create Template from Session', fi: 'Luo malli harjoituksesta' },
  startFromTemplate: { en: 'Start Session from Template', fi: 'Aloita harjoitus mallista' },
  weeklySessionCount: { en: 'Weekly Session Count', fi: 'Viikon harjoitusmäärä' },
  weeklyTonnage: { en: 'Weekly Tonnage', fi: 'Viikon tonni' },
  weeklyCardioMinutes: { en: 'Weekly Cardio Minutes', fi: 'Viikon kardio minuutit' },
  personalRecords: { en: 'Personal Records', fi: 'Henkilökohtaiset ennätykset' },
  maxWeight: { en: 'Max Weight', fi: 'Maksimipaino' },
  estimated1RM: { en: 'Estimated 1RM', fi: 'Arvioitu 1RM' },
  thisWeek: { en: 'This Week', fi: 'Tämä viikko' },
  lastWeek: { en: 'Last Week', fi: 'Viime viikko' },
  weeksAgo: { en: 'weeks ago', fi: 'viikkoa sitten' },
  exportBackup: { en: 'Export Backup', fi: 'Vie varmuuskopio' },
  importBackup: { en: 'Import Backup', fi: 'Tuo varmuuskopio' },
  exportCSV: { en: 'Export CSV', fi: 'Vie CSV' },
  name: { en: 'Name', fi: 'Nimi' },
  noExercises: { en: 'No exercises', fi: 'Ei liikkeitä' },
  noSessions: { en: 'No sessions', fi: 'Ei harjoituksia' },
  noTemplates: { en: 'No templates', fi: 'Ei malleja' },
  optional: { en: 'Optional', fi: 'Valinnainen' },
  select: { en: 'Select', fi: 'Valitse' },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('mgt-language');
    return (saved === 'fi' || saved === 'en') ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('mgt-language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}
