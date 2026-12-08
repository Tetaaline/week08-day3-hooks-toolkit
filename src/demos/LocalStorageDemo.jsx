import { useLocalStorage } from "../hooks/useLocalStorage.js"

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage("toolkit-name", "")

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">4. useLocalStorage</h2>
      <label className="flex flex-col gap-1 text-sm">
        Your name
        <input value={name} onChange={(event) => setName(event.target.value)} className="rounded border p-2" />
      </label>
      <p className="mt-2 text-sm text-gray-600">
        {name ? `Saved: ${name}. Refresh the page, it is still here.` : "Type a name, then refresh the page."}
      </p>
    </section>
  )
}

export default LocalStorageDemo
