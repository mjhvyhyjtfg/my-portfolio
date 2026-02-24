'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    brightness: number;
    setBrightness: (value: number) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('dark'); // Default to dark as it looks more premium
    const [brightness, setBrightness] = useState<number>(100);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('site-theme') as Theme;
        const savedBrightness = localStorage.getItem('site-brightness');

        if (savedTheme) setTheme(savedTheme);
        if (savedBrightness) setBrightness(parseInt(savedBrightness));
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('site-theme', theme);
            localStorage.setItem('site-brightness', brightness.toString());
        }
    }, [theme, brightness, isLoaded]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, brightness, setBrightness }}>
            <div
                className={`app-wrapper ${theme}`}
                style={{
                    filter: `brightness(${brightness}%)`,
                    transition: 'filter 0.3s ease, background 0.3s ease'
                }}
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
