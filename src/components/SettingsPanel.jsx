import { useSettings } from "../context/SettingsContext.jsx";
import { translations } from "../translations.js";

function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } =
    useSettings();
  const t = translations[language];

  const themeOptions = [
    { value: "light", label: t.light, icon: "☀️" },
    { value: "dark", label: t.dark, icon: "🌙" },
  ];

  const languageOptions = [
    { value: "en", label: "EN", hint: t.english },
    { value: "th", label: "TH", hint: t.thai },
  ];

  return (
    <section className="card settings-panel">
      <h2 className="card-title">{t.settingsTitle}</h2>

      <div className="settings-row">
        <span className="settings-label">{t.themeLabel}</span>
        <div className="button-group">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={theme === option.value ? "option-btn active" : "option-btn"}
              aria-pressed={theme === option.value}
              onClick={() => setTheme(option.value)}
            >
              <span aria-hidden="true">{option.icon}</span> {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-row">
        <span className="settings-label">{t.languageLabel}</span>
        <div className="button-group">
          {languageOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={
                language === option.value ? "option-btn active" : "option-btn"
              }
              aria-pressed={language === option.value}
              title={option.hint}
              onClick={() => setLanguage(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="reset-btn" onClick={resetSettings}>
        {t.reset}
      </button>
    </section>
  );
}

export default SettingsPanel;
