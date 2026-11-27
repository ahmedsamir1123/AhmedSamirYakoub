import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
let language = 'en';
try {
  if (localStorage.getItem('portfolio-language') === 'ar') language = 'ar';
} catch {
  /* English remains the default when storage is unavailable. */
}
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: {} },
    ar: { translation: {} },
  },
  lng: language,
  fallbackLng: 'en',
  supportedLngs: ['en', 'ar'],
  interpolation: { escapeValue: false },
});
export default i18n;
