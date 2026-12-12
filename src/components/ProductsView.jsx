import { useProducts } from "../hooks/useProducts.js"
import ProductGrid from "./ProductGrid.jsx"

// Baseline (naive) version: only "loading" and "success" are handled well.
// Each following step improves one state.
export default function ProductsView({ category, simulate }) {
  const { status, data, error } = useProducts({ category, simulate })

  if (status === "loading") return <p>Loading…</p>
  if (status === "error" && !data) return <p>Error: {error.message}</p>
  return <ProductGrid products={data.products} />
}
