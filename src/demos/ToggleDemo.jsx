import { useToggle } from "../hooks/useToggle.js"

function ToggleDemo() {
  const [isOpen, toggleOpen] = useToggle(false)

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">1. useToggle</h2>
      <button type="button" onClick={toggleOpen} className="rounded bg-blue-600 px-3 py-1 text-white">
        {isOpen ? "Hide panel" : "Show panel"}
      </button>
      {isOpen && <p className="mt-3 rounded bg-blue-50 p-3">Hello! This panel is shown with useToggle.</p>}
    </section>
  )
}

export default ToggleDemo
