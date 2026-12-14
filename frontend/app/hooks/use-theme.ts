import { useEffect, useState } from "react"

export type Theme = "light" | "dark"

/** 本地存储 key，需与 root.tsx 中防止首屏闪烁的内联脚本保持一致 */
export const themeStorageKey = "my-web-demo-theme"

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function readTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(themeStorageKey)
    if (stored === "light" || stored === "dark") {
      return stored
    }
  } catch {
    // 隐私模式等场景下无法读取存储，回退到系统偏好
  }
  return getSystemTheme()
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof window === "undefined" ? "light" : readTheme()
  )

  useEffect(() => {
    applyTheme(theme)
    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch {
      // 忽略写入失败，仅影响下次访问的初始主题
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"))
  }

  return { theme, toggleTheme }
}
