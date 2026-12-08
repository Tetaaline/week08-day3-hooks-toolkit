import { useRef, useState } from "react"
import { useClickOutside } from "../hooks/useClickOutside.js"

function ClickOutsideDemo() {
  const [isOpen, setIsOpen] = useState(false)
  // The ref wraps the button and the menu, so clicking either one doesn't count as "outside"
  const dropdownRef = useRef(null)

  useClickOutside(dropdownRef, () => setIsOpen(false))

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">8. useClickOutside</h2>
      <div ref={dropdownRef} className="relative inline-block">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="rounded bg-blue-600 px-3 py-1 text-white"
        >
          Menu ▾
        </button>
        {isOpen && (
          <ul className="absolute left-0 mt-1 w-40 rounded border bg-white shadow">
            <li className="p-2 hover:bg-gray-100">Profile</li>
            <li className="p-2 hover:bg-gray-100">Settings</li>
            <li className="p-2 hover:bg-gray-100">Log out</li>
          </ul>
        )}
      </div>
      <p className="mt-2 text-sm text-gray-600">Open the menu, then click anywhere else to close it.</p>
    </section>
  )
}

export default ClickOutsideDemo
