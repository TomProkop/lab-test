import { useMemo, useState, useSyncExternalStore } from "react"
import {
  FluentProvider,
  createDarkTheme,
  createLightTheme,
  type BrandVariants,
} from "@fluentui/react-components"
import { PcfProvider } from "@/providers/pcf-provider"
import { ThemeProviderContext, type Theme } from "@/providers/theme-context"

const orangeBrand: BrandVariants = {
  10: "#1A0800",
  20: "#331000",
  30: "#4D1800",
  40: "#662100",
  50: "#802900",
  60: "#993100",
  70: "#A83900",
  80: "#B34000",
  90: "#C6530D",
  100: "#D76A20",
  110: "#E6813D",
  120: "#F1995B",
  130: "#F7B17D",
  140: "#FAC8A3",
  150: "#FDE0CB",
  160: "#FFF1E8",
}

const lightTheme = createLightTheme(orangeBrand)
const darkTheme = createDarkTheme(orangeBrand)

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)")

// Tracks the OS color scheme live, so "system" follows it without a reload.
function usePrefersDark() {
  return useSyncExternalStore(
    (onChange) => {
      darkQuery.addEventListener("change", onChange)
      return () => darkQuery.removeEventListener("change", onChange)
    },
    () => darkQuery.matches
  )
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "app-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  )
  const prefersDark = usePrefersDark()
  const isDark = theme === "dark" || (theme === "system" && prefersDark)
  const tokenTheme = isDark ? darkTheme : lightTheme

  const fluentDesignLanguage = useMemo(() => ({ isDarkTheme: isDark, tokenTheme }), [isDark, tokenTheme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider value={value}>
      <FluentProvider theme={tokenTheme} style={{ minHeight: "100dvh" }}>
        <PcfProvider fluentDesignLanguage={fluentDesignLanguage}>
          {children}
        </PcfProvider>
      </FluentProvider>
    </ThemeProviderContext.Provider>
  )
}
