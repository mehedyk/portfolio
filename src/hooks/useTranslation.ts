import { useLanguageStore } from '@/stores/languageStore';
import { translations } from '@/i18n/translations';

export const useTranslation = () => {
  const { language } = useLanguageStore();

  const t = (key: string): string => {
    // Only English and Bangla are offered in the UI; anything else saved from an older version falls back to English.
    const langTranslations = (language === 'bn' ? translations.bn : translations.en);
    return langTranslations[key] || translations['en'][key] || key;
  };

  return { t, language };
};
