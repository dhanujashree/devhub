import { createContext, useEffect, useState } from "react";
import MainLayout from "./layouts/MainLayout";
import AppRoutes from "./routes/AppRoutes";

export const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem("devhub_theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("devhub_theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </ThemeContext.Provider>
  );
}

export default App;