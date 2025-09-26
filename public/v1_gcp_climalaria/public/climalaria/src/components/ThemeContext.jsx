import React, { createContext, useContext, useState, useEffect } from "react";

// Create the context with theme and colors
const ThemeContext = createContext();

// Custom hook to use the theme context
export function useTheme() {
  return useContext(ThemeContext);
}

// Theme provider component with custom colors
export function ThemeProvider({ children, customThemes }) {
  // Try to get theme from localStorage or default to light
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    // Check for saved preference or system preference
    return savedTheme === "dark" || 
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  
  // Add support for multiple custom themes
  const [activeTheme, setActiveTheme] = useState(() => {
    const savedCustomTheme = localStorage.getItem("customTheme");
    return savedCustomTheme || "default";
  });

  // Apply theme changes to HTML element and localStorage
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save preference to localStorage
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);
  
  // Apply custom theme changes
  useEffect(() => {
    // Remove all custom theme classes
    if (customThemes) {
      Object.keys(customThemes).forEach(themeName => {
        document.documentElement.classList.remove(`theme-${themeName}`);
      });
      
      // Add the active theme class
      if (activeTheme !== "default") {
        document.documentElement.classList.add(`theme-${activeTheme}`);
      }
      
      // Save custom theme preference
      localStorage.setItem("customTheme", activeTheme);
    }
  }, [activeTheme, customThemes]);

  // Toggle theme function
  const toggleTheme = () => {
    setIsDarkMode(prevMode => !prevMode);
  };
  
  // Set custom theme function
  const setTheme = (themeName) => {
    if (themeName && (themeName === "default" || (customThemes && customThemes[themeName]))) {
      setActiveTheme(themeName);
    }
  };

  // Context value
  const value = {
    isDarkMode,
    toggleTheme,
    activeTheme,
    setTheme,
    availableThemes: customThemes ? { default: "Default", ...customThemes } : { default: "Default" }
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}