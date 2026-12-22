import { IconMoon, IconSun } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";

function ThemeProvider() {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains("dark"));
    }, []);

    function toggleMode() {
        const nextIsDark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.add("theme-transition-suppressed");
        document.documentElement.classList.toggle("dark", nextIsDark);
        document.documentElement.classList.toggle("light", !nextIsDark);
        window.localStorage.setItem("theme", nextIsDark ? "dark" : "light");
        window.localStorage.removeItem("isDarkMode");
        window.requestAnimationFrame(() => {
            document.documentElement.classList.remove(
                "theme-transition-suppressed"
            );
        });
        setIsDark(nextIsDark);
    }

    return (
        <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Aktifkan tema ${isDark ? "terang" : "gelap"}`}
            title={`Aktifkan tema ${isDark ? "terang" : "gelap"}`}
            onClick={toggleMode}
        >
            {isDark ? (
                <IconSun aria-hidden="true" size={18} />
            ) : (
                <IconMoon aria-hidden="true" size={18} />
            )}
        </button>
    );
}

export default ThemeProvider;
