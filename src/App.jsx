import ToggleDemo from "./demos/ToggleDemo.jsx"
import DebounceDemo from "./demos/DebounceDemo.jsx"
import DocumentTitleDemo from "./demos/DocumentTitleDemo.jsx"
import LocalStorageDemo from "./demos/LocalStorageDemo.jsx"
import WindowSizeDemo from "./demos/WindowSizeDemo.jsx"
import OnlineStatusDemo from "./demos/OnlineStatusDemo.jsx"
import KeyPressDemo from "./demos/KeyPressDemo.jsx"
import ClickOutsideDemo from "./demos/ClickOutsideDemo.jsx"

function App() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Build Your Hooks Toolkit</h1>
      <ToggleDemo />
      <DebounceDemo />
      <DocumentTitleDemo />
      <LocalStorageDemo />
      <WindowSizeDemo />
      <OnlineStatusDemo />
      <KeyPressDemo />
      <ClickOutsideDemo />
    </main>
  )
}

export default App
