
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AppSettingsContext = createContext(null);

const defaultSettings = {
  theme: "light",
  view: "grid",
};

export function AppSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      return {
        ...defaultSettings,
        ...JSON.parse(localStorage.getItem("appSettings") || "{}"),
      };
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "appSettings",
      JSON.stringify(settings)
    );

    document.documentElement.classList.toggle(
      "dark",
      settings.theme === "dark"
    );
  }, [settings]);

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  const changeView = (view) => {
    setSettings((prev) => ({
      ...prev,
      view,
    }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <AppSettingsContext.Provider
      value={{
        settings,
        toggleTheme,
        changeView,
        resetSettings,
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);

  if (!context) {
    throw new Error(
      "useAppSettings must be inside AppSettingsProvider"
    );
  }

  return context;
}
