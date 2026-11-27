
Feature: Dynamic Search and Filter
US1: As a Barangay Resident, I want to search for resources by name and filter them by category and availability status, so equipment can be found depending on what event and activity.
    AC1.1: I am on the main "Borrow Items" page, when I type an item name into the search bar, then the list displays only items matching my search.
    AC1.2: I am browsing the resource catalog, when I select a category from the category dropdown, it displays only items belonging to that selected category.
    AC1.3: I am looking for equipment to borrow right away, when I select "Available" from the status filter dropdown, then items that are available will be shown.


Feature: Interactive Item Details 
US2: As a Barangay Resident, I want to click on an item to view its full details and borrowing rules, so that I know the item's condition, custodian, and terms before requesting it.
    AC2.1: I am viewing the list in the main page, when I click on a specific item, it displays the item's photo, description, custodian name, available quantity, and borrowing rules.
    AC2.2: The item details are open and the item status is "Available", when I look at the bottom of the modal, then I see an active "Request to Borrow" button alongside a "Close" button.
    AC2.3: The item details modal is open, when I click the "Close" button, then the modal closes and I am returned to the main resource catalog.


Feature: Borrow Request Form with Client-Side Validation 
US3: As a Barangay Resident, I want to fill out and submit a validated borrow request form, so that I can reserve available barangay equipment without submitting incomplete or invalid dates.
    AC3.1: I have opened the borrow request form for an available item, when I try to submit the form with missing required fields (Name, Contact Number, Borrow Date, or Return Date), then the form prevents submission and displays inline error messages highlighting the empty fields.
    AC3.2: I am filling out the borrow request form, when I enter a contact number in an invalid format, then an inline validation error message appears immediately explaining the formatting.
    AC3.3: I have entered a valid name, contact number, borrow date, return date, and item quantity, when I click "Submit Request", then my reservation is recorded and appears as "PENDING" on my "My Request" page.

Feature: Admin Dashboard Request Management
US4: As a Barangay Staff / Resource Custodian, I want to approve pending borrow requests and mark borrowed items as returned so that inventory counts and statuses stay accurate.
    AC4.1: I am on the Admin Dashboard, when I click "Approve" on a pending request, then the request is approved and the available quantity decreases.
    AC4.2: A resident returns an item, when I click "Mark Return" on the Admin Dashboard, then the item's status resets to "Available" and its quantity increases.
    AC4.3: A borrowed item passes its due date, when I view the Admin Dashboard, then the "Overdue" counter updates to flag the unreturned item.
