import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
const THEME_KEY = 'expense-ai-theme';

const getSystemTheme = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'system');
    const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

    const resolvedTheme = theme === 'system' ? systemTheme : theme;

    useEffect(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const updateSystemTheme = (event) => setSystemTheme(event.matches ? 'dark' : 'light');

        setSystemTheme(media.matches ? 'dark' : 'light');
        media.addEventListener('change', updateSystemTheme);

        return () => media.removeEventListener('change', updateSystemTheme);
    }, []);

    useEffect(() => {
        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = resolvedTheme;
        root.style.colorScheme = resolvedTheme;
    }, [resolvedTheme]);

    const value = useMemo(
        () => ({
            theme,
            resolvedTheme,
            setTheme,
        }),
        [theme, resolvedTheme]
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);