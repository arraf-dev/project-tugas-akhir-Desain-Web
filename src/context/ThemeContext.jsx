import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './themeContextValue.js'
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js'

function loadInitialDarkMode() {
  const saved = readStorage(STORAGE_KEYS.THEME, 'light')
  return saved === 'dark'
}

export default function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(loadInitialDarkMode)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    const themeValue = darkMode ? 'dark' : 'light'
    writeStorage(STORAGE_KEYS.THEME, themeValue)
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev)
  }, [])

  const openDrawer = useCallback(() => setIsDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), [])
  const toggleDrawer = useCallback(() => setIsDrawerOpen(prev => !prev), [])

  const toggleChat = useCallback(() => setIsChatOpen(prev => !prev), [])
  const closeChat = useCallback(() => setIsChatOpen(false), [])

  const value = useMemo(
    () => ({
      darkMode,
      toggleDarkMode,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      isChatOpen,
      toggleChat,
      closeChat,
    }),
    [
      darkMode,
      toggleDarkMode,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      isChatOpen,
      toggleChat,
      closeChat,
    ],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
