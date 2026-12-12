import { useState } from "react"
import ProductsView from "./components/ProductsView.jsx"
import ReviewsWidget from "./components/ReviewsWidget.jsx"

const CATEGORIES = ["all", "beauty", "fragrances", "furniture", "groceries"]
const SIMULATIONS = [
  ["normal", "Normal"],
  ["slow", "Slow network (2.5s)"],
  ["error500", "Server error (500)"],
  ["badurl", "Wrong URL (404)"],
  ["empty", "Empty result"],
]

export default function App() {
  const [category, setCategory] = useState("all")
  const [simulate, setSimulate] = useState("normal")

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-xl font-bold">Mini-Shop · States Gallery</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4 shadow">
          <label className="text-sm">
            <span className="mb-1 block text-slate-600">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          {/* Gallery tool: force each state to take screenshots for STATES.md */}
          <label className="text-sm">
            <span className="mb-1 block text-slate-600">Simulate (for STATES.md)</span>
            <select
              value={simulate}
              onChange={(e) => setSimulate(e.target.value)}
              className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5"
            >
              {SIMULATIONS.map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </label>
        </div>

        <ProductsView category={category} simulate={simulate} />

        <ReviewsWidget />
      </main>
    </div>
  )
}
