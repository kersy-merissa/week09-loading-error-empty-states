import { useCallback, useEffect, useState } from "react"
import { fetchProducts } from "../lib/api.js"

// ONE status value instead of contradicting booleans.
//   "loading" -> first load, no data yet        (show skeleton)
//   "success" -> data is ready                  (show content; may be empty -> EmptyState)
//   "error"   -> last request failed            (no data -> ErrorState; data -> stale-with-error banner)
// `isFetching` is separate on purpose: it means "a request is in flight right now",
// which is how we express the "refreshing" state (old data + subtle indicator).
export function useProducts({ category, query, simulate }) {
  const [state, setState] = useState({ status: "loading", data: null, error: null, isFetching: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    setState((s) => ({
      ...s,
      isFetching: true,
      status: s.data ? "success" : "loading", // keep old data while refreshing
      error: null,
    }))

    fetchProducts({ category, query, simulate, signal: controller.signal })
      .then((data) => setState({ status: "success", data, error: null, isFetching: false }))
      .catch((error) => {
        if (error.name === "AbortError") return // ignore cancelled requests
        setState((s) => ({ ...s, status: "error", error, isFetching: false }))
      })

    return () => controller.abort() // prevents race conditions when filters change quickly
  }, [category, query, simulate, attempt])

  const refetch = useCallback(() => setAttempt((n) => n + 1), [])

  return { ...state, refetch }
}
