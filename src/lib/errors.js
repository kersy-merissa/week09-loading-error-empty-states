// Turns technical errors into plain-language messages (answers: what happened? is my data safe? what can I do?)
export function getErrorMessage(error) {
  if (!navigator.onLine || error?.name === "TypeError") {
    return "You seem to be offline. We'll show your saved list; changes will sync when you reconnect."
  }
  const status = error?.status
  if (status === 404) return "This item doesn't exist anymore. Try browsing similar products."
  if (status >= 500) return "We couldn't load products because our server had a problem. Your cart is saved."
  if (status === 429) return "Too many requests right now. Please wait a moment and try again."
  return "We couldn't load this right now. Your cart is saved. Please try again."
}
