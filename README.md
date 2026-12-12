# Week 9 · Day 2 — Loading, Error & Empty State Patterns

**Mini-Shop · States Gallery**: a small React app that handles every state a data view can be in, not just "loading" and "success".

Built with React 19, Vite, Tailwind CSS v4 and `react-error-boundary`. Data comes from [dummyjson.com](https://dummyjson.com).

## 1. Introduction

Users judge an app by how it behaves when things are not perfect: the first second while data loads, the moment the network drops, the search that finds nothing. This project builds those "in-between" states on purpose.

Every data view is a small state machine:

| State | Meaning | What the user sees | Where in this project |
|---|---|---|---|
| idle | nothing requested yet | a hint | (empty search box) |
| loading | first load, no data | skeleton matching the final layout | `ProductGridSkeleton` |
| success | data ready | the content | `ProductGrid` |
| empty | success, zero items | explanation + next action | `EmptyState` |
| error | failed, no data | message + retry | `ErrorState` |
| refreshing | old data, fetching new | old content (faded) + subtle indicator | `opacity-60` + delayed `Spinner` |
| stale-with-error | refresh failed, old data exists | old content + non-blocking warning | `InlineWarning` |

Key idea: use one `status` value (`loading`, `success`, `error`) instead of separate booleans (`isLoading`, `isError`, `hasData`) that can contradict each other.

## 2. Project structure

~~~
week09-loading-error-empty-states/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── STATES.md              # screenshots of every state
├── screenshots/
└── src/
    ├── main.jsx           # app-level ErrorBoundary
    ├── App.jsx            # tabs, filters, Simulate dropdown, offline banner
    ├── index.css
    ├── lib/
    │   ├── api.js         # fetchProducts() + simulated slow/500/404/empty
    │   └── errors.js      # plain-language error messages
    ├── hooks/
    │   ├── useProducts.js     # the status state machine
    │   ├── useDelayedFlag.js  # prevents the spinner flash
    │   └── useOnlineStatus.js # offline detection
    └── components/
        ├── Skeletons.jsx, ProductCard.jsx, ProductGrid.jsx, ProductsView.jsx
        ├── ErrorState.jsx, EmptyState.jsx, StatusBits.jsx
        ├── ReviewsWidget.jsx, AppFallback.jsx
        ├── PriceSummary.jsx   # lazy-loaded (Suspense)
        └── OtherViews.jsx     # empty cart + "All orders delivered"
~~~

## 3. Run it

~~~bash
npm install
npm run dev
~~~

## 4. Workflow: one commit per step

| Step | What it does | Commit |
|---|---|---|
| Setup | Vite + React + Tailwind scaffold | `chore: scaffold Vite + React + Tailwind project` |
| Data | `api.js`, `useProducts` (single status), basic grid | `feat: data layer and single-status state machine` |
| 1 | Skeletons that match the real layout (no layout shift) | `feat(step-1): ...` |
| 2 | `useDelayedFlag`: loader only after 300 ms | `feat(step-2): ...` |
| 3 | Keep old content, faded, while refreshing | `feat(step-3): ...` |
| 4 | `ErrorState` with retry, `InlineWarning` | `feat(step-4): ...` |
| 5 | Error boundaries: app level + Reviews widget | `feat(step-5): ...` |
| 6 | Three empty states: first use, no results, done | `feat(step-6): ...` |
| 7 | `aria-live` status line, `role="alert"`, `aria-busy` | `feat(step-7): ...` |
| Bonus | Offline banner; lazy + Suspense | `feat(bonus): ...` |

Use the **Simulate** dropdown (slow, 500, 404, empty) to force each state, then screenshot it into `STATES.md`.

## 5. Self-check answers

1. **Seven states:** idle, loading, success, empty, error, refreshing, stale-with-error. Beginners usually forget empty, refreshing and stale-with-error.
2. A skeleton is better when the layout is known (cards, lists, profiles): it shows the shape of what is coming and avoids layout jump. Spinners suit small or unknown areas, short waits and buttons.
3. A spinner flash is a loader that appears for about 80 ms and vanishes, which looks like a glitch. Prevent it by showing the loader only after a short delay (`useDelayedFlag`, 300 ms).
4. What happened? Is my data safe? What can I do?
5. Error Boundaries catch errors while rendering. They do not catch errors in event handlers or async code (use `try/catch` plus state).
6. First use (welcome + primary action), no results (echo the query + Clear filters), cleared/done (positive message).
7. Put status text in an `aria-live="polite"` region, use `role="alert"` for errors, and `aria-busy` on updating regions.
