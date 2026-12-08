import { useEffect, useState } from "react"

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay)
    // A new keystroke cancels the old timer, so only the last value gets through.
    return () => clearTimeout(id)
  }, [value, delay])

  return debouncedValue
}
