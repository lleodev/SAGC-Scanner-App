import React from 'react'
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Appearance, useColorScheme } from "react-native";

type Theme = 'light' | 'dark'

interface ThemeContextProps {
    theme : Theme
    toggleTheme : () => void
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

export const ThemeProvider : React.FC< {children : ReactNode } > = ({ children }) => {
    
    const colorScheme = useColorScheme()
    const [ theme, setTheme ] = useState<Theme>(colorScheme === 'dark' ? 'dark' : 'light' )

    useEffect(() => {
        setTheme(colorScheme === 'dark' ? 'dark' : 'light')
    }, [colorScheme])

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useDarkMode = () : ThemeContextProps => {
    const context = useContext(ThemeContext)
    if (!context)
            throw new Error('useDarkMode must be used within a ThemeProvider')
    return context
}