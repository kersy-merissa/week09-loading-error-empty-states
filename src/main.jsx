import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ErrorBoundary } from "react-error-boundary"
import App from "./App.jsx"
import AppFallback from "./components/AppFallback.jsx"
import "./index.css"

// Step 5a: the app-level boundary is the "last line of defence".
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={AppFallback} onError={(err) => console.error(err)}>
      <App />
    </ErrorBoundary>
  </StrictMode>
)
