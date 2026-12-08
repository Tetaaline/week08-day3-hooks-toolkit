import { useState } from "react"

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial)

  function toggle() {
    setValue((current) => !current)
  }

  return [value, toggle]
}
