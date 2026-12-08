import { useEffect } from "react"

export function useClickOutside(ref, handler) {
  useEffect(() => {
    function handleMouseDown(event) {
      // Only call the handler when the click is outside the element
      if (ref.current && !ref.current.contains(event.target)) {
        handler()
      }
    }
    document.addEventListener("mousedown", handleMouseDown)
    return () => document.removeEventListener("mousedown", handleMouseDown)
  }, [ref, handler])
}
