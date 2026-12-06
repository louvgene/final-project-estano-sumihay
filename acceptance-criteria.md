Feature: Sign In and Account Access
US1: As a resident or admin, I want to sign in, sign up, or sign out so I can use the web app.
    AC1.1: I am on the sign-in or sign-up screen, fill out sign-up, or click admin sign-in, then I enter the main page.
    AC1.2: I am signed in, when I click Sign Out or click Request to Borrow with no session, then my session clears and I go to the sign-in screen.

Feature: Browse and Filter Items
US2: As a resident or user, I want to search items, filter by category and status, and switch themes so I can find items and read well.
    AC2.1: I am on Browse Items, when I type in the search box, then matching items show up right away and the item count updates.
    AC2.2: I am on Browse Items, when I pick a category or status, then only matching items show up, or a message tells me to try another name or clear filters.
    AC2.3: I am on any screen, when I click the theme button, then light and dark mode switch and stay saved.

Feature: Borrow Items and Track Requests
US3: As a resident, I want to view item details, send a borrow request with valid dates, and check my request status so I can borrow items and track them.
    AC3.1: I am on Browse Items, when I click an item card, then its details, rules, and stock open in a box, and Request to Borrow is disabled if unavailable or stock is 0.
    AC3.2: I open the borrow form, when I pick a borrow date (not in the past) and a return date (at least 3 days later) and submit, then a Pending request saves with quantity 1 and a toast shows, or bad dates show an error.
    AC3.3: I am signed in as a resident, when I open My Requests, then I see my requests and their status, and approved requests past their return date show as Overdue.

Feature: Admin Requests and Inventory Management
US4: As an admin, I want to manage requests and update item stock and status so records and inventory stay right.
    AC4.1: I am on Admin Dashboard, when I click Approve on a Pending request, then its status becomes Approved and stock drops (or a toast shows if stock is low), and clicking Reject sets it to Rejected.
    AC4.2: I am on Admin Dashboard, when I click Mark Returned on an Approved request, then its status becomes Returned and stock goes up; when I click Delete and confirm, then the request deletes and stock goes back if it was Approved.
    AC4.3: I am on the admin inventory table, when I click -1, +1, or change status, then stock and status update (setting stock to 0 for Under Repair) and the catalog and admin view refresh.