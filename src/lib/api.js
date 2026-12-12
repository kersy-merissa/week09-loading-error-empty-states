// Data source: https://dummyjson.com (free, no API key).
// `simulate` lets us force each state on demand for the States Gallery:
//   "normal" | "slow" | "error500" | "badurl" | "empty"
const BASE = "https://dummyjson.com"

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms)
    signal?.addEventListener("abort", () => {
      clearTimeout(id)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })

function buildUrl({ category, query, simulate }) {
  if (simulate === "badurl") return `${BASE}/prodcts` // wrong URL -> 404
  if (simulate === "empty") return `${BASE}/products/search?q=zzzzzzzzzz`
  if (query) return `${BASE}/products/search?q=${encodeURIComponent(query)}&limit=12`
  if (category && category !== "all") return `${BASE}/products/category/${category}?limit=12`
  return `${BASE}/products?limit=12`
}

export async function fetchProducts({ category, query, simulate = "normal", signal }) {
  if (simulate === "slow") await wait(2500, signal)

  if (simulate === "error500") {
    await wait(400, signal)
    const err = new Error("Request failed with status 500")
    err.status = 500
    throw err
  }

  const res = await fetch(buildUrl({ category, query, simulate }), { signal })
  if (!res.ok) {
    const err = new Error(`Request failed with status ${res.status}`)
    err.status = res.status
    throw err
  }
  return res.json() // { products: [...], total, skip, limit }
}
