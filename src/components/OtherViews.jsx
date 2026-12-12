import EmptyState from "./EmptyState.jsx"

// First-use empty state: new user, nothing in the cart yet.
export function CartView({ onBrowse }) {
  return (
    <EmptyState
      icon="🛒"
      title="Your cart is empty"
      description="Add a product to get started."
      action={
        <button onClick={onBrowse} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          Browse products
        </button>
      }
    />
  )
}

// "Done" empty state: a positive message, not an error.
export function OrdersView() {
  return <EmptyState icon="🎉" title="All orders delivered" description="You're all caught up." />
}
