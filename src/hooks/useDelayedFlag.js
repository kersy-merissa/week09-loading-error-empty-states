import { useEffect, useState } from "react"

// Step 2: avoid the "spinner flash".
// The flag only becomes true after `delay` ms, so fast responses never show a loader.
export function useDelayedFlag(flag, delay = 300) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!flag) {
      setShow(false)
      return
    }
    const id = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(id)
  }, [flag, delay])
  return show
}
