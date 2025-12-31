import { Moon, Sun } from "lucide-react";
import { useTheme } from "../provider/ThemeProvider";

export function ThemeSwitcher() {
    const { theme, setTheme } = useTheme();

    return (
        <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 rounded-lg bg-transparent hover:bg-black/5 dark:hover:bg-white/10 transition-colors border border-border"
            aria-label="Toggle theme"
        >
            {theme === "light" ? (
                <Moon className="w-5 h-5 text-[#0F172A]" />
            ) : (
                <Sun className="w-5 h-5 text-[#F8FAFC]" />
            )}
        </button>
    );
}
