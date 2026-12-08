import { useKeyPress } from "../hooks/useKeyPress.js"

function KeyPressDemo() {
  const escapePressed = useKeyPress("Escape")

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">7. useKeyPress</h2>
      <p className={`rounded p-3 ${escapePressed ? "bg-yellow-200 font-semibold" : "bg-gray-50"}`}>
        {escapePressed ? "Escape is pressed!" : "Press and hold the Escape key."}
      </p>
    </section>
  )
}

export default KeyPressDemo
