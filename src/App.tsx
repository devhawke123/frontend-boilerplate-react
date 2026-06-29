import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-8 text-center">
      <div className="flex gap-8">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img
            src={viteLogo}
            className="h-24 transition-[filter] hover:drop-shadow-[0_0_2em_#646cffaa]"
            alt="Vite logo"
          />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img
            src={reactLogo}
            className="h-24 animate-[spin_20s_linear_infinite] transition-[filter] hover:drop-shadow-[0_0_2em_#61dafbaa]"
            alt="React logo"
          />
        </a>
      </div>
      <h1 className="text-4xl font-bold sm:text-5xl">Vite + React</h1>
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          className="rounded-lg border border-transparent bg-slate-900 px-5 py-2.5 font-medium text-white hover:border-indigo-500"
          onClick={() => setCount((c) => c + 1)}
        >
          count is {count}
        </button>
        <p className="text-slate-500">
          Edit <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">src/App.tsx</code> and
          save to test HMR
        </p>
      </div>
    </div>
  )
}
