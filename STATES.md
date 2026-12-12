# STATES.md — States Gallery for the Mini-Shop

Screenshots of every state for the product grid. Put image files in the `screenshots/` folder and keep the file names below (or edit the links).

How to reproduce each one: run `npm run dev`, open the **Products** tab, and use the **Simulate** dropdown, the **Category** dropdown and the **Search** box.

| # | State | How to trigger it | Screenshot |
|---|---|---|---|
| 1 | Loading (skeleton) | Simulate → *Slow network*, then reload the page | ![loading](screenshots/01-loading.png) |
| 2 | Success | Simulate → *Normal* | ![success](screenshots/02-success.png) |
| 3 | Refreshing (old grid faded + spinner) | Simulate → *Slow*, then change Category | ![refreshing](screenshots/03-refreshing.png) |
| 4 | Error (no data) | Reload with Simulate → *Server error (500)* or *Wrong URL (404)* | ![error](screenshots/04-error.png) |
| 5 | Stale-with-error (banner + old data) | Load normally, then switch Simulate → *Server error (500)* | ![stale](screenshots/05-stale-with-error.png) |
| 6 | Empty: no results | Search `zzzzzz`, or Simulate → *Empty result* | ![no-results](screenshots/06-no-results.png) |
| 7 | Empty: first use | Cart tab | ![first-use](screenshots/07-empty-cart.png) |
| 8 | Empty: done | Orders tab | ![done](screenshots/08-orders-done.png) |
| 9 | Offline banner | DevTools → Network → Offline | ![offline](screenshots/09-offline.png) |
| 10 | Widget error boundary | Tick *Crash this widget* in Reviews | ![boundary](screenshots/10-error-boundary.png) |

## Notes
- Skeleton vs real layout (no jump): _write what you observed_
- Spinner flash: _describe what happens on a fast connection with the 300 ms delay_
- Accessibility check (NVDA / VoiceOver / Chrome accessibility tree): _what was announced_
