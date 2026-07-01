import { useEffect, useState } from "react";
import { Moon, Sun, CloudSun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "neumosoft-theme";

type Theme = "dark" | "graphite" | "paper";
const ORDER: Theme[] = ["dark", "graphite", "paper"];

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("graphite", theme === "graphite");
  root.classList.toggle("paper", theme === "paper");
  root.style.colorScheme = theme === "paper" ? "light" : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? "dark";
    const safe: Theme = ORDER.includes(stored) ? stored : "dark";
    setTheme(safe);
    applyTheme(safe);
  }, []);

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
    setTheme(next);
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  const Icon = theme === "dark" ? Moon : theme === "graphite" ? CloudSun : Sun;
  const label =
    theme === "dark" ? "Dark" : theme === "graphite" ? "Graphite" : "Light";

  return (
    <button
      aria-label={`Theme: ${label}. Click to cycle.`}
      title={`Theme: ${label}`}
      onClick={cycle}
      className="relative grid h-9 w-9 place-items-center rounded-full border hairline transition-colors hover:bg-muted"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <Icon className="h-4 w-4" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
