import ToggleDemo from "./demos/ToggleDemo.jsx"
import DebounceDemo from "./demos/DebounceDemo.jsx"

function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Build Your Hooks Toolkit</h1>
      <ToggleDemo />
      <DebounceDemo />
    </main>
  )
}

export default App
