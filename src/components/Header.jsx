import { useSettings } from "../context/SettingsContext.jsx";
import { translations } from "../translations.js";

function Header() {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <header className="app-header">
      <h1>{t.title}</h1>
      <p className="app-subtitle">{t.subtitle}</p>
    </header>
  );
}

export default Header;
