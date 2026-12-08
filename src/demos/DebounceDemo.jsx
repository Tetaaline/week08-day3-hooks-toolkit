import { useState } from "react"
import { useDebounce } from "../hooks/useDebounce.js"

function DebounceDemo() {
  const [text, setText] = useState("")
  const debouncedText = useDebounce(text, 500)

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">2. useDebounce</h2>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type quickly..."
        className="w-full rounded border p-2"
      />
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <p className="rounded bg-gray-50 p-2">Live: {text}</p>
        <p className="rounded bg-green-50 p-2">Debounced (500ms): {debouncedText}</p>
      </div>
    </section>
  )
}

export default DebounceDemo
