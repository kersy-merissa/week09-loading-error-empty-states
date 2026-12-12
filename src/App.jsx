import { useState } from "react"
import ProductsView from "./components/ProductsView.jsx"
import ReviewsWidget from "./components/ReviewsWidget.jsx"
import { CartView, OrdersView } from "./components/OtherViews.jsx"
import { ProductDetailsSkeleton } from "./components/Skeletons.jsx"
import { OfflineBanner } from "./components/StatusBits.jsx"
import { useOnlineStatus } from "./hooks/useOnlineStatus.js"

const CATEGORIES = ["all", "beauty", "fragrances", "furniture", "groceries"]
const SIMULATIONS = [
  ["normal", "Normal"],
  ["slow", "Slow network (2.5s)"],
  ["error500", "Server error (500)"],
  ["badurl", "Wrong URL (404)"],
  ["empty", "Empty result"],
]
const TABS = [
  ["products", "Products"],
  ["cart", "Cart"],
  ["orders", "Orders"],
]

export default function App() {
  const online = useOnlineStatus()
  const [tab, setTab] = useState("products")
  const [category, setCategory] = useState("all")
  const [searchInput, setSearchInput] = useState("")
  const [query, setQuery] = useState("")
  const [simulate, setSimulate] = useState("normal")
  const [showDetailsSkeleton, setShowDetailsSkeleton] = useState(false)

  const clearFilters = () => {
    setCategory("all")
    setSearchInput("")
    setQuery("")
    setSimulate("normal")
  }

  return (
    <div className="min-h-screen">
      {!online && <OfflineBanner />}

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">Mini-Shop · States Gallery</h1>
          <nav aria-label="Main" className="flex gap-1">
            {TABS.map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                aria-current={tab === id ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  tab === id ? "bg-slate-900 text-white" : "hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {tab === "products" && (
          <>
            <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4 shadow">
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  setQuery(searchInput.trim())
                }}
              >
                <label className="text-sm">
                  <span className="mb-1 block text-slate-600">Search</span>
                  <input
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="e.g. mascara"
                    className="rounded-lg border border-slate-300 px-3 py-1.5"
                  />
                </label>
                <button type="submit" className="self-end rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-700">
                  Search
                </button>
              </form>

              <label className="text-sm">
                <span className="mb-1 block text-slate-600">Category</span>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    setQuery("")
                    setSearchInput("")
                  }}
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

            <ProductsView
              category={category}
              query={query}
              simulate={simulate}
              onClearFilters={clearFilters}
            />

            <ReviewsWidget />

            <section className="rounded-xl bg-white p-4 shadow">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showDetailsSkeleton}
                  onChange={(e) => setShowDetailsSkeleton(e.target.checked)}
                />
                Preview the product details skeleton
              </label>
              {showDetailsSkeleton && (
                <div className="mt-4">
                  <ProductDetailsSkeleton />
                </div>
              )}
            </section>
          </>
        )}

        {tab === "cart" && <CartView onBrowse={() => setTab("products")} />}
        {tab === "orders" && <OrdersView />}
      </main>
    </div>
  )
}
