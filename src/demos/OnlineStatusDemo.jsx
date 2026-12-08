import { useOnlineStatus } from "../hooks/useOnlineStatus.js"

function OnlineStatusDemo() {
  const isOnline = useOnlineStatus()

  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-xl font-semibold">6. useOnlineStatus</h2>
      <p className={isOnline ? "text-green-700" : "text-red-700"}>{isOnline ? "● Online" : "● Offline"}</p>
      <p className="mt-2 text-sm text-gray-600">In DevTools → Network, switch to Offline to test it.</p>
    </section>
  )
}

export default OnlineStatusDemo
