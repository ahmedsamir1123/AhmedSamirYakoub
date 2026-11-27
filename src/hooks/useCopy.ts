import { useTranslation } from 'react-i18next';
export function useCopy() {
  const { i18n } = useTranslation();
  const isArabic = (i18n.resolvedLanguage || i18n.language).startsWith('ar');
  return {
    isArabic,
    i18n,
    copy: (english: string, arabic: string) => (isArabic ? arabic : english),
  };
}
