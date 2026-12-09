Entry 1: [December 5, 2026]
 User story: Sign In & Access — US1: Sign in or sign up as a resident or admin
 What I asked: Help me build a sample sign-in, sign-up, and admin sign-in screen in app.html and script.js without requiring real passwords for testing.
 What the AI suggested: Tabbed forms (signin-form, #signup-form, #admin-login-form)
 What I changed or rejected, and why: Kept resident sign-up lightweight by defaulting a blank name to "Sample Resident" and phone to "09170000000" so testing borrow flows takes fewer clicks.
 How I tested it: Tested switching between Sign In, Sign Up, and Admin Sign In tabs, submitting each form, and confirming the header badge and visible views match the selected role.
 What I learned: Separating sample auth state (currentUser) from catalog/request data makes switching between resident and admin roles straightforward during demos.

Entry 2: [December 5, 2026]
 User story: Sign In & Access — US2: Navigate between overview/hash routes and sign-in screen
 What I asked: How can I support hash routing (#signup, #admin, #signin) when coming from index.html and keep navigation clean on mobile?
 What the AI suggested: Reading location.hash on boot to call switchAuthTab(hash) and toggling .open+ aria-expanded on #nav and #burger.
 What I changed or rejected, and why: Added show(v) to close the mobile menu automatically whenever a view is selected and scroll back to the top so users don't land mid-page.
 How I tested it: Opened app.html#signup and app.html#admin, resized to mobile width to test #burger, and verified clicking a nav link closes the drawer.
 What I learned: Updating aria-current and aria-expanded alongside visual classes keeps keyboard and screen-reader navigation in sync.

Entry 3: [December 5, 2026]
 User story: Sign In & Access — US3: Sign out to exit or switch accounts
 What I asked: Show me how to sign out cleanly and clear the session without wiping saved items or requests.
 What the AI suggested: A #switch-account click handler that sets currentUser = null, calls saveSession(), hides #app-shell, shows #auth-gate, and resets to the signin tab.
 What I changed or rejected, and why: Stored the active session in sessionStorage (hiram-session) instead of localStorage so closing the tab clears the temporary sample session while localStorage keeps catalog and request updates.
 How I tested it: Signed in as a resident, clicked Sign Out, confirmed #auth-gate reappeared and #nav-admin stayed hidden, and signed in as Admin afterward.
 What I learned: sessionStorage and localStorage serve different lifespans—useful when separating temporary login sessions from persistent app state.

Entry 4: [December 5, 2026]
 User story: Browse & Filter — US1: View and search shared barangay items
 What I asked: How do I render the 20 barangay items in #grid with live name search and a result counter?
 What the AI suggested: A renderGrid() function filtering defaultItems / items by #q.value.trim().toLowerCase(), updating #count (X of Y items), and rendering card buttons.
 What I changed or rejected, and why: Escaped dynamic text with esc() and added attachImageFallback() with inline SVG data URLs so item cards never break even if an image fails to load.
 How I tested it: Typed partial and full item names (such as "Tent" and "Blood Pressure") into #q and verified #count and the visible cards updated immediately.
 What I learned: Escaping user-facing strings before injecting innerHTML prevents accidental HTML/attribute breakage from special characters.

Entry 5: [December 6, 2026]
  User story: Browse & Filter — US2: Filter items by category and status
  What I asked: Show me how to combine the search box with #fc (category) and #fs (status) dropdowns  
  and   show a helpful empty state.
  What the AI suggested: Filtering items with (!c || i.cat === c) && (!s || i.status === s) across input
  listeners on #q, #fc, and #fs.
  What I changed or rejected, and why:Used .empty with grid-column: 1 / -1 so the "No items match your
  search" message spans the full grid width instead of sitting in a single narrow column.
  How I tested it: Filtered by Medical, Events, Tools, Sports, and Emergency, combined category 
  with Under Repair or Borrowed, and tested an unmatched filter combination.
  What I learned: Using grid-column: 1 / -1 on empty-state cards keeps CSS grid layouts aligned when
  zero results match.

Entry 6: [December 6, 2026]
 User story: Browse & Filter — US3: Switch between light and dark theme
 What I asked: How can I add a light/dark theme toggle on both the auth screen (#theme-auth) and header (#theme) that respects system preference?
 What the AI suggested: A toggleTheme() function checking r.dataset.theme or matchMedia("(prefers-color-scheme:dark)"), setting data-theme, and saving "hiram-theme" in localStorage.
 What I changed or rejected, and why: Wired both #theme and #theme-auth to the same toggleTheme() function and read "hiram-theme" on startup so the chosen theme persists across sign-out and reload.
 How I tested it: Toggled the theme button on #auth-gate, signed in, toggled #theme in the header, and refreshed the page to verify the theme stayed consistent.
 What I learned: Driving CSS variables via data-theme on :root lets you support system dark mode while still letting users override it manually.

Entry 7: [December 6, 2026]
 User story: Borrow & Track — US1: View item details, custodian info, quantity, and borrowing rules
 What I asked: Help me populate the item details <dialog> (#dlg) with item image, status badge, description, custodian, available quantity, and borrowing rules.
 What the AI suggested: An openItem(id) helper that finds the item by ID, fills #dt, #dbadge, #dd, #dm, and #dr, and calls $("#dlg").showModal().
 What I changed or rejected, and why: Hid #req when currentUser.role === "admin" and disabled #req when sel.status !== "Available" || sel.qty < 1 so admins don't borrow items and unavailable items can't be requested.
 How I tested it: Opened an Available item, a Borrowed item (Folding Cots & Sleeping Mats), and an Under Repair item (Ladder) as both a resident and an admin.
 What I learned: Native <dialog> with showModal() and backdrop click handling gives modal behavior and focus trapping with minimal code.

Entry 8: [December 6, 2026]
 User story: Borrow & Track — US2: Pick borrow and return dates and send a borrow request
 What I asked: How do I enforce a minimum 3-day return period after the borrow date and validate quantity and dates before saving a request?
 What the AI suggested: syncReturnBounds() using addDays(b, 3) to set #fr.min and validate() checking past borrow dates, short return dates, integer quantity, and available stock before pushing to reqs.
 What I changed or rejected, and why: Used Date.UTC inside addDays() so adding days to YYYY-MM-DD strings avoids local timezone/daylight issues, and auto-adjusted #fr.value when #fb changes.
 How I tested it: Changed #fb and verified #fr moved to +3 days, then tested submitting a return date 1–2 days after #fb and a quantity greater than sel.qty.
 What I learned: Keeping date math in UTC (Date.UTC) and formatting with .toISOString().slice(0, 10) prevents off-by-one date bugs.

Entry 9: [December 6, 2026]
 User story: Borrow & Track — US3: Check "My Requests" and see Pending, Approved, Overdue, Returned, or Rejected statuses
 What I asked: How do I display a resident's own requests in #mine and show Overdue when an approved request passes its return date?
 What the AI suggested: Filtering reqs by matching name and zone, reversing order, and using isOver(r) (r.status === "Approved" && r.to < day(0)) with lbl(r) to render badges.
 What I changed or rejected, and why: Standardized zone formatting with shortZone() when loading saved requests and sessions so "Zone 1" matches reliably without storing full zone text.
 How I tested it: Signed in as Juan Dela Cruz and Maria Lopez, submitted a new Pending request, and checked Overdue and Approved badge styling in #mine.
 What I learned: Computing derived states like Overdue at render time keeps stored request statuses (Pending, Approved, Returned, Rejected) clean and accurate as dates pass.

Entry 10: [December 6, 2026]
 User story: Admin Management — US1: Approve or reject borrow requests
 What I asked: How do I let the admin approve or reject Pending requests and deduct stock only when approved?
 What the AI suggested: Delegating clicks on #tbody for data-a="ok" and data-a="rej", checking it.qty < q before approving, decrementing it.qty, and setting status = "Borrowed" if it.qty <= 0.
 What I changed or rejected, and why: Blocked approval with a toast warning if it.qty < q rather than allowing negative inventory counts.
 How I tested it: Approved a Pending request and verified item quantity decreased in #inv-tbody and #grid, tested a request exceeding stock, and rejected a Pending request.
 What I learned: Guarding state transitions (it.qty < q) before mutating reqs and items prevents inconsistent inventory numbers.

Entry 11: [December 6, 2026]
 User story: Admin Management — US2: Mark items as returned or delete requests
 What I asked: How should marking an Approved request as returned or deleting a request update inventory and request records?
 What the AI suggested: Handling data-a="ret" by setting status = "Returned" and adding q back to it.qty, and handling data-a="del" after confirm() while restoring q if the deleted request was Approved.
 What I changed or rejected, and why: Preserved Under Repair status (if (it.status !== "Under Repair") it.status = "Available") on return or deletion so an item marked under repair isn't accidentally flipped back to Available.
 How I tested it: Marked an approved request as Returned to confirm stock increased, and tested deleting both a non-approved and an Approved request.
 What I learned: Restoring stock on Approved request deletion avoids losing track of borrowed units when cleaning up test or mistaken records.

Entry 12: [December 6, 2026]
 User story: Admin Management — US3: Change item stock and status to keep catalog up to date
 What I asked: Show me how to add -1 and +1 stock buttons and a status dropdown in #inv-tbody and save changes to localStorage.
 What the AI suggested: Event listeners on #inv-tbody (onclick for data-inv="inc" | "dec" and onchange for data-inv-status) calling saveItems(), renderGrid(), and renderAdmin().
 What I changed or rejected, and why: Forced it.qty = 0 when an admin changes an item's status to "Under Repair", and updated status to "Available" when incrementing from 0 while "Borrowed" so stock and status stay sensible.
 How I tested it: Clicked -1 and +1 on inventory items, switched a status to Under Repair and back, checked #grid updates, and reloaded the page to confirm localStorage persistence.
 What I learned: Re-rendering dependent views (renderGrid() and renderAdmin()) right after saveItems() keeps every screen in sync without manual refreshes.
