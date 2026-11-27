import { useCopy } from '../hooks/useCopy';
export default function LanguageSwitcher() {
  const { isArabic, i18n } = useCopy();
  return (
    <button
      className="language-switch"
      lang={isArabic ? 'en' : 'ar'}
      onClick={() => {
        const language = isArabic ? 'en' : 'ar';
        void i18n.changeLanguage(language);
        try {
          localStorage.setItem('portfolio-language', language);
        } catch {
          /* Language still changes for this visit. */
        }
      }}
      aria-label={isArabic ? 'Switch to English' : 'التبديل للعربية'}
    >
      {isArabic ? 'EN' : 'عربي'}
    </button>
  );
}
