# Build Your Hooks Toolkit

**Class session:** Week 8 – Day 3: Custom Hooks

**Author:** Teta Aline

## What it does

One page with eight custom Hooks, each in its own file in `src/hooks/` with a named export, and a small demo for each one:

| Hook | Demo |
| --- | --- |
| `useToggle(initial)` | Show/hide a panel |
| `useDebounce(value, delay)` | Live text next to the debounced text |
| `useDocumentTitle(title)` | Input that changes the browser tab title |
| `useLocalStorage(key, initialValue)` | A name that survives a page refresh |
| `useWindowSize()` | Current window width and height |
| `useOnlineStatus()` | Online / Offline indicator |
| `useKeyPress(targetKey)` | Shows when Escape is pressed |
| `useClickOutside(ref, handler)` | Dropdown that closes when you click outside it |

## How to run it

```bash
npm install
npm run dev
```

## Component, plain function, custom Hook

- **Component:** a function whose name starts with a capital letter and returns JSX to show on the screen.
- **Plain function:** a normal JavaScript function that takes inputs and returns a value, with no Hooks inside, so it can be called anywhere.
- **Custom Hook:** a function whose name starts with `use` and calls other Hooks (like `useState` or `useEffect`), so several components can reuse the same stateful logic.

## How `useLocalStorage` works

- **Inputs:** `key`, the name it is saved under in localStorage, and `initialValue`, used when nothing is saved yet.
- **Return value:** `[value, setValue]`, the same shape as `useState`, so a component uses it the same way.
- **State:** `useState` with a function (lazy init). On the first render only, it reads `localStorage.getItem(key)` and turns the text back into a value with `JSON.parse`. If nothing is saved, or the saved text is broken, the `try/catch` falls back to `initialValue`.
- **Effect:** every time `key` or `value` changes, it saves `JSON.stringify(value)` to localStorage, inside a `try/catch` in case storage is full or blocked.
- **Cleanup:** none is needed. Saving to localStorage is a one-off action, not a timer or listener that keeps running.
