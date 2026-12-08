import { useEffect, useState } from "react"

export function useLocalStorage(key, initialValue) {
  // Lazy init: read localStorage only on the first render, not on every render.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log("Could not save to localStorage")
    }
  }, [key, value])

  return [value, setValue]
}
