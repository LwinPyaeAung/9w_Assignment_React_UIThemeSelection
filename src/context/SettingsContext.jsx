import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "app-settings";

export const defaultSettings = { theme: "light", language: "en" };

// Read the saved settings once, before the first render. Anything unexpected in
// localStorage (missing key, broken JSON, unknown values) falls back to defaults
// so the app can never start in a state the UI cannot show.
function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultSettings;

    const parsed = JSON.parse(stored);
    return {
      theme: parsed.theme === "dark" ? "dark" : "light",
      language: parsed.language === "th" ? "th" : "en",
    };
  } catch {
    return defaultSettings;
  }
}

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings);

  // Persist on every change, and mirror the settings onto <html> so the CSS
  // variables and the document language follow along.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    document.documentElement.setAttribute("data-theme", settings.theme);
    document.documentElement.setAttribute("lang", settings.language);
  }, [settings]);

  function setTheme(theme) {
    setSettings((prev) => ({ ...prev, theme }));
  }

  function setLanguage(language) {
    setSettings((prev) => ({ ...prev, language }));
  }

  function resetSettings() {
    setSettings(defaultSettings);
  }

  const value = {
    theme: settings.theme,
    language: settings.language,
    setTheme,
    setLanguage,
    resetSettings,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used inside a SettingsProvider");
  }
  return context;
}
