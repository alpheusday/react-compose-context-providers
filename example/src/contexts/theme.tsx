import * as React from "react";

type Theme = "light" | "dark";

type ThemeMode = Theme | "system";

type ThemeContextType = {
    theme: Theme;
    mode: ThemeMode;
    setMode: (mode: ThemeMode) => void;
};

const ThemeContext = React.createContext<ThemeContextType | null>(null);

type ThemeContextProviderProps = {
    defaultMode?: ThemeMode;
    children?: React.ReactNode;
};

const ThemeContextProvider = (
    props: ThemeContextProviderProps,
): React.JSX.Element => {
    const [mode, setMode] = React.useState<ThemeMode>(
        props.defaultMode ?? "system",
    );

    const theme: Theme =
        mode === "system"
            ? globalThis.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light"
            : mode;

    const value = React.useMemo<ThemeContextType>(
        () => ({
            theme,
            mode,
            setMode,
        }),
        [theme, mode],
    );

    return (
        <ThemeContext.Provider value={value}>
            {props.children}
        </ThemeContext.Provider>
    );
};

const useThemeContext = (): ThemeContextType => {
    const context = React.useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useThemeContext must be used within a ThemeContextProvider",
        );
    }

    return context;
};

export type { Theme, ThemeContextProviderProps, ThemeContextType, ThemeMode };
export { ThemeContextProvider, useThemeContext };
