import { useSettings } from "../context/SettingsContext.jsx";
import { translations } from "../translations.js";

function PreviewCard() {
  const { theme, language } = useSettings();
  const t = translations[language];

  return (
    <section className="card preview-card">
      <h2 className="card-title">{t.previewTitle}</h2>

      <div className="preview-row">
        <span className="preview-label">{t.currentTheme}</span>
        <span className="preview-value">
          {theme === "dark" ? t.dark : t.light}
        </span>
      </div>

      <div className="preview-row">
        <span className="preview-label">{t.currentLanguage}</span>
        <span className="preview-value">
          {language === "th" ? t.thai : t.english}
        </span>
      </div>

      <p className="preview-message">{t.previewMessage}</p>
      <p className="preview-note">{t.savedNote}</p>
    </section>
  );
}

export default PreviewCard;
