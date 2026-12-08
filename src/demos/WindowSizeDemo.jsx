import { useWindowSize } from "../hooks/useWindowSize.js"

function WindowSizeDemo() {
  const { width, height } = useWindowSize()

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">5. useWindowSize</h2>
      <p>
        Window: <strong>{width}</strong> × <strong>{height}</strong> px
      </p>
      <p className="mt-2 text-sm text-gray-600">Resize the browser window to see it change.</p>
    </section>
  )
}

export default WindowSizeDemo
