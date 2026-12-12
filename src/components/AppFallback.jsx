// Step 5a: last line of defence - shown if the WHOLE app crashes while rendering.
export default function AppFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="mx-auto mt-24 max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <p className="text-3xl" aria-hidden="true">💥</p>
      <h1 className="mt-2 text-lg font-semibold text-red-900">Something went wrong</h1>
      <p className="mt-1 text-sm text-red-800">The app hit an unexpected problem. Your cart is saved.</p>
      <pre className="mt-3 overflow-auto rounded bg-white p-2 text-left text-xs text-red-700">{error.message}</pre>
      <div className="mt-4 flex justify-center gap-2">
        <button onClick={resetErrorBoundary} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          Try again
        </button>
        <button onClick={() => window.location.reload()} className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-800 hover:bg-red-100">
          Reload page
        </button>
      </div>
    </div>
  )
}
