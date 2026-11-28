import { useEffect, useState } from "react";

const storageKey = "portfolio-theme-preference";
type Theme = "dark" | "light";

const defaultTheme: Theme = "dark";

function ThemeToggle() {
  // Le thème enregistré est appliqué avant l'affichage par le script de index.html ;
  // on le relit après le montage pour que le rendu pré-généré et le client concordent.
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  useEffect(() => {
    if (document.documentElement.dataset.theme === "light") setTheme("light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Le choix reste actif tant que la page est ouverte.
    }

    setTheme(nextTheme);
  };

  const isLight = theme === "light";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Activer le thème sombre" : "Activer le thème clair"}
      title={isLight ? "Activer le thème sombre" : "Activer le thème clair"}
    >
      <span aria-hidden="true">{isLight ? "☀︎" : "☾"}</span>
    </button>
  );
}

export default ThemeToggle;
