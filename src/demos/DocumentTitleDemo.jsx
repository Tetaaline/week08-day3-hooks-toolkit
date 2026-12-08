import { useState } from "react"
import { useDocumentTitle } from "../hooks/useDocumentTitle.js"

function DocumentTitleDemo() {
  const [title, setTitle] = useState("Build Your Hooks Toolkit")
  useDocumentTitle(title)

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">3. useDocumentTitle</h2>
      <label className="flex flex-col gap-1 text-sm">
        Tab title
        <input value={title} onChange={(event) => setTitle(event.target.value)} className="rounded border p-2" />
      </label>
      <p className="mt-2 text-sm text-gray-600">Look at the browser tab while you type.</p>
    </section>
  )
}

export default DocumentTitleDemo
