# Sauce Demo Application - Comprehensive Test Plan

## Application Overview

The Sauce Demo (Swag Labs) application is an e-commerce demonstration platform designed for testing automation tools. The application features:

- **Authentication System**: Multiple user types with different behaviors (standard, locked out, problem, performance glitch, error, visual users)
- **Product Catalog**: Six products with images, descriptions, and pricing
- **Shopping Cart**: Add/remove items with persistent cart badge counter
- **Product Sorting**: Multiple sort options (name A-Z/Z-A, price low-to-high/high-to-low)
- **Product Details**: Individual product detail pages accessible via product name/image links
- **Checkout Flow**: Three-step checkout process (cart → information → overview → complete)
- **Navigation Menu**: Side menu with options for All Items, About, Logout, and Reset App State
- **URL Structure**: Clean URLs for different pages (inventory, cart, checkout steps, product details)

## Test Scenarios

### 1. User Authentication

**Seed:** `tests/seed.spec.ts` (empty state - no login)

#### 1.1 Valid Login with Standard User
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "standard_user" in the Username field
3. Enter "secret_sauce" in the Password field
4. Click the "Login" button

**Expected Results:**
- User is redirected to the inventory page (https://www.saucedemo.com/inventory.html)
- Page title displays "Swag Labs"
- Products page displays with "Products" heading
- Six products are visible in the inventory
- Shopping cart icon is visible in the header

#### 1.2 Login with Empty Credentials
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Leave Username field empty
3. Leave Password field empty
4. Click the "Login" button

**Expected Results:**
- User remains on the login page
- Error message is displayed indicating required fields
- No redirect occurs
- Error message clearly identifies the issue

#### 1.3 Login with Invalid Username
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "invalid_user" in the Username field
3. Enter "secret_sauce" in the Password field
4. Click the "Login" button

**Expected Results:**
- User remains on the login page
- Error message displays indicating invalid credentials
- Username and password fields remain populated with entered values or are cleared

#### 1.4 Login with Invalid Password
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "standard_user" in the Username field
3. Enter "wrong_password" in the Password field
4. Click the "Login" button

**Expected Results:**
- User remains on the login page
- Error message displays indicating invalid credentials
- Username field may remain populated, password field should be cleared or show error state

#### 1.5 Login with Locked Out User
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "locked_out_user" in the Username field
3. Enter "secret_sauce" in the Password field
4. Click the "Login" button

**Expected Results:**
- User remains on the login page
- Error message displays indicating the user has been locked out
- Message explains why access is denied
- No redirect to inventory page occurs

#### 1.6 Login with Problem User
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "problem_user" in the Username field
3. Enter "secret_sauce" in the Password field
4. Click the "Login" button

**Expected Results:**
- User is redirected to the inventory page
- User should verify if any visual or functional anomalies occur
- Products may display incorrectly (this is the expected behavior for problem user)

#### 1.7 Login with Performance Glitch User
**Steps:**
1. Navigate to https://www.saucedemo.com/
2. Enter "performance_glitch_user" in the Username field
3. Enter "secret_sauce" in the Password field
4. Click the "Login" button

**Expected Results:**
- Login process may take longer than usual (several seconds delay)
- User is eventually redirected to the inventory page
- All functionality should work normally after login completes

---

### 2. Product Inventory Display

**Seed:** `tests/seed.spec.ts`

#### 2.1 Verify All Products Display
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Verify the Products heading is visible
3. Count the number of product items displayed

**Expected Results:**
- Six products are displayed:
  - Sauce Labs Backpack ($29.99)
  - Sauce Labs Bike Light ($9.99)
  - Sauce Labs Bolt T-Shirt ($15.99)
  - Sauce Labs Fleece Jacket ($49.99)
  - Sauce Labs Onesie ($7.99)
  - Test.allTheThings() T-Shirt (Red) ($15.99)
- Each product displays: image, name, description, price, and "Add to cart" button
- Default sort order is "Name (A to Z)"

#### 2.2 Verify Product Images Load
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Check that each product has a visible image

**Expected Results:**
- All six product images are loaded and visible
- No broken image icons appear
- Images are properly sized and aligned

#### 2.3 Verify Product Information Completeness
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. For each product, verify the presence of:
   - Product name
   - Product description
   - Product price
   - Add to cart button

**Expected Results:**
- All products have complete information displayed
- Text is readable and properly formatted
- Prices are displayed with $ symbol
- All buttons are clickable

---

### 3. Product Sorting

**Seed:** `tests/seed.spec.ts`

#### 3.1 Sort Products by Name (A to Z)
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on the sort dropdown
3. Select "Name (A to Z)"

**Expected Results:**
- Products are sorted alphabetically by name:
  1. Sauce Labs Backpack
  2. Sauce Labs Bike Light
  3. Sauce Labs Bolt T-Shirt
  4. Sauce Labs Fleece Jacket
  5. Sauce Labs Onesie
  6. Test.allTheThings() T-Shirt (Red)
- Sort dropdown displays "Name (A to Z)" as selected

#### 3.2 Sort Products by Name (Z to A)
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on the sort dropdown
3. Select "Name (Z to A)"

**Expected Results:**
- Products are sorted in reverse alphabetical order:
  1. Test.allTheThings() T-Shirt (Red)
  2. Sauce Labs Onesie
  3. Sauce Labs Fleece Jacket
  4. Sauce Labs Bolt T-Shirt
  5. Sauce Labs Bike Light
  6. Sauce Labs Backpack
- Sort dropdown displays "Name (Z to A)" as selected

#### 3.3 Sort Products by Price (Low to High)
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on the sort dropdown
3. Select "Price (low to high)"

**Expected Results:**
- Products are sorted by price from lowest to highest:
  1. Sauce Labs Onesie ($7.99)
  2. Sauce Labs Bike Light ($9.99)
  3. Sauce Labs Bolt T-Shirt ($15.99)
  4. Test.allTheThings() T-Shirt (Red) ($15.99)
  5. Sauce Labs Backpack ($29.99)
  6. Sauce Labs Fleece Jacket ($49.99)
- Sort dropdown displays "Price (low to high)" as selected

#### 3.4 Sort Products by Price (High to Low)
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on the sort dropdown
3. Select "Price (high to low)"

**Expected Results:**
- Products are sorted by price from highest to lowest:
  1. Sauce Labs Fleece Jacket ($49.99)
  2. Sauce Labs Backpack ($29.99)
  3. Sauce Labs Bolt T-Shirt ($15.99)
  4. Test.allTheThings() T-Shirt (Red) ($15.99)
  5. Sauce Labs Bike Light ($9.99)
  6. Sauce Labs Onesie ($7.99)
- Sort dropdown displays "Price (high to low)" as selected

#### 3.5 Verify Sort Persistence
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Select "Price (low to high)" from the sort dropdown
3. Add any item to cart
4. Click the cart icon to go to cart
5. Click "Continue Shopping" to return to inventory

**Expected Results:**
- Sort order remains "Price (low to high)" after returning to inventory
- Products remain sorted by price from low to high
- Added item is still in cart (cart badge shows correct count)

---

### 4. Product Details Page

**Seed:** `tests/seed.spec.ts`

#### 4.1 Navigate to Product Details via Product Name
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on "Sauce Labs Backpack" product name link

**Expected Results:**
- User is redirected to product detail page (URL: /inventory-item.html?id=4)
- Page displays:
  - Product name: "Sauce Labs Backpack"
  - Product description
  - Product price: $29.99
  - Large product image
  - "Add to cart" button
  - "Back to products" button
- Shopping cart icon remains visible in header

#### 4.2 Navigate to Product Details via Product Image
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on a product image (e.g., Sauce Labs Bike Light image)

**Expected Results:**
- User is redirected to the product detail page for that specific product
- Page displays complete product information
- URL includes the product ID parameter
- Navigation elements remain functional

#### 4.3 Add to Cart from Product Details Page
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click on "Sauce Labs Onesie" product name
3. On the product detail page, click "Add to cart"

**Expected Results:**
- Cart badge in header increments to "1"
- "Add to cart" button changes to "Remove" button
- User remains on product detail page
- Product is added to cart

#### 4.4 Return to Inventory from Product Details
**Steps:**
1. Navigate to a product detail page (any product)
2. Click the "Back to products" button

**Expected Results:**
- User is redirected back to the inventory page
- All products are displayed
- Previous sort order is maintained
- Cart contents remain unchanged
- Shopping cart badge shows correct item count

---

### 5. Shopping Cart Management

**Seed:** `tests/seed.spec.ts`

#### 5.1 Add Single Item to Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click "Add to cart" button on "Sauce Labs Backpack"

**Expected Results:**
- Cart badge appears in header showing "1"
- "Add to cart" button changes to "Remove" button for that product
- All other products still show "Add to cart" button
- Product is added to cart

#### 5.2 Add Multiple Items to Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click "Add to cart" on "Sauce Labs Backpack"
3. Click "Add to cart" on "Sauce Labs Bike Light"
4. Click "Add to cart" on "Sauce Labs Bolt T-Shirt"

**Expected Results:**
- Cart badge shows "3"
- All three selected products show "Remove" button
- Other products still show "Add to cart" button
- Cart contains all three items

#### 5.3 Remove Item from Inventory Page
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click "Add to cart" on "Sauce Labs Backpack"
3. Verify cart badge shows "1"
4. Click "Remove" button on "Sauce Labs Backpack"

**Expected Results:**
- Cart badge disappears or shows "0"
- "Remove" button changes back to "Add to cart"
- Product is removed from cart
- Cart is now empty

#### 5.4 View Cart with Items
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to cart
3. Click the shopping cart icon in the header

**Expected Results:**
- User is redirected to cart page (URL: /cart.html)
- Page heading displays "Your Cart"
- Both products are listed with:
  - Quantity: 1 for each
  - Product name (as clickable link)
  - Product description
  - Product price
  - "Remove" button for each item
- "Continue Shopping" and "Checkout" buttons are visible at the bottom

#### 5.5 View Empty Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Do not add any items to cart
3. Click the shopping cart icon in the header

**Expected Results:**
- User is redirected to cart page (URL: /cart.html)
- Page heading displays "Your Cart"
- No products are listed
- QTY and Description headers are still visible
- "Continue Shopping" and "Checkout" buttons are visible
- Cart badge is not visible or shows "0"

#### 5.6 Remove Item from Cart Page
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to cart
3. Navigate to cart page
4. Click "Remove" button for "Sauce Labs Backpack"

**Expected Results:**
- "Sauce Labs Backpack" is removed from cart display
- Cart badge updates to "1"
- "Sauce Labs Bike Light" remains in cart
- User remains on cart page
- "Sauce Labs Backpack" shows "Add to cart" if user returns to inventory

#### 5.7 Continue Shopping from Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add any item to cart
3. Navigate to cart page
4. Click "Continue Shopping" button

**Expected Results:**
- User is redirected back to inventory page
- All products are displayed
- Cart badge still shows item count
- Previously added items remain in cart
- Sort order is maintained

#### 5.8 Navigate to Product Details from Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Fleece Jacket" to cart
3. Navigate to cart page
4. Click on "Sauce Labs Fleece Jacket" product name link in cart

**Expected Results:**
- User is redirected to product detail page for Sauce Labs Fleece Jacket
- Product details are displayed correctly
- Cart badge still shows "1"
- "Remove" button is displayed (since item is already in cart)

---

### 6. Checkout Process - Information Step

**Seed:** `tests/seed.spec.ts`

#### 6.1 Access Checkout with Items in Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" to cart
3. Navigate to cart page
4. Click "Checkout" button

**Expected Results:**
- User is redirected to checkout information page (URL: /checkout-step-one.html)
- Page heading displays "Checkout: Your Information"
- Three input fields are displayed:
  - First Name
  - Last Name
  - Zip/Postal Code
- "Cancel" and "Continue" buttons are visible at the bottom
- Cart badge still shows "1"

#### 6.2 Submit Checkout Form with Valid Information
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Enter "John" in First Name field
3. Enter "Doe" in Last Name field
4. Enter "12345" in Zip/Postal Code field
5. Click "Continue" button

**Expected Results:**
- User is redirected to checkout overview page (URL: /checkout-step-two.html)
- No error messages are displayed
- Form data is accepted
- Page heading changes to "Checkout: Overview"

#### 6.3 Submit Checkout Form with Empty Fields
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Leave all fields empty
3. Click "Continue" button

**Expected Results:**
- User remains on checkout information page
- Error message is displayed: "Error: First Name is required"
- Error icon/indicator appears on the First Name field
- Form is not submitted
- Cart contents remain unchanged

#### 6.4 Submit Checkout Form Missing Last Name
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Enter "John" in First Name field
3. Leave Last Name field empty
4. Enter "12345" in Zip/Postal Code field
5. Click "Continue" button

**Expected Results:**
- User remains on checkout information page
- Error message is displayed: "Error: Last Name is required"
- Error indicator appears on the Last Name field
- First Name and Zip code values are retained
- Form is not submitted

#### 6.5 Submit Checkout Form Missing Zip Code
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Enter "John" in First Name field
3. Enter "Doe" in Last Name field
4. Leave Zip/Postal Code field empty
5. Click "Continue" button

**Expected Results:**
- User remains on checkout information page
- Error message is displayed: "Error: Postal Code is required"
- Error indicator appears on the Zip/Postal Code field
- First Name and Last Name values are retained
- Form is not submitted

#### 6.6 Cancel Checkout from Information Page
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Enter any values in the form fields (optional)
3. Click "Cancel" button

**Expected Results:**
- User is redirected back to cart page
- Cart contents remain unchanged
- Items are still in cart
- Form data is not saved
- User can continue shopping or proceed to checkout again

#### 6.7 Dismiss Form Validation Error
**Steps:**
1. Complete steps to reach checkout information page with item in cart
2. Click "Continue" without filling fields (trigger error)
3. Verify error message appears
4. Click the X button on the error message (if available)

**Expected Results:**
- Error message is dismissed/hidden
- User can now fill in the form fields
- Error indicators on fields may remain until corrected
- User can retry form submission

---

### 7. Checkout Process - Overview Step

**Seed:** `tests/seed.spec.ts`

#### 7.1 Verify Checkout Overview Display
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" ($29.99) and "Sauce Labs Bike Light" ($9.99) to cart
3. Proceed to checkout
4. Fill in checkout information form with valid data
5. Click "Continue"

**Expected Results:**
- User is on checkout overview page (URL: /checkout-step-two.html)
- Page heading displays "Checkout: Overview"
- Order summary shows:
  - Both products with quantity (1 each), name, description, and price
  - Payment Information: "SauceCard #31337"
  - Shipping Information: "Free Pony Express Delivery!"
  - Price Total section showing:
    - Item total: $39.98
    - Tax: $3.20
    - Total: $43.18
- "Cancel" and "Finish" buttons are visible

#### 7.2 Verify Product Links on Overview Page
**Steps:**
1. Complete steps to reach checkout overview page with items
2. Click on a product name link (e.g., "Sauce Labs Backpack")

**Expected Results:**
- User is redirected to the product detail page
- Product information is displayed correctly
- User can navigate back to continue checkout process
- Cart contents remain unchanged

#### 7.3 Verify Price Calculations
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add specific products to cart and note their prices
3. Proceed through checkout to overview page
4. Manually calculate expected totals

**Expected Results:**
- Item total equals sum of all product prices
- Tax is calculated correctly (appears to be 8% in the example)
- Total equals Item total + Tax
- All prices are displayed with $ symbol and 2 decimal places
- Calculations are accurate

#### 7.4 Cancel Order from Overview Page
**Steps:**
1. Complete steps to reach checkout overview page with items
2. Click "Cancel" button

**Expected Results:**
- User is redirected back to inventory page
- Cart is NOT cleared (items remain in cart)
- Cart badge shows correct item count
- User can resume shopping or restart checkout process
- Order is not placed

#### 7.5 Complete Order Successfully
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add one or more items to cart
3. Proceed through checkout (cart → information → overview)
4. Click "Finish" button on overview page

**Expected Results:**
- User is redirected to checkout complete page (URL: /checkout-complete.html)
- Success page displays:
  - Page heading: "Checkout: Complete!"
  - Success image (Pony Express)
  - Thank you message: "Thank you for your order!"
  - Confirmation message: "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
  - "Back Home" button
- Cart badge is cleared (no longer visible or shows 0)

---

### 8. Checkout Process - Complete

**Seed:** `tests/seed.spec.ts`

#### 8.1 Return to Inventory from Complete Page
**Steps:**
1. Complete a full checkout process successfully
2. On the checkout complete page, click "Back Home" button

**Expected Results:**
- User is redirected to inventory page
- All products are displayed normally
- Cart is empty (no badge or badge shows 0)
- User can start shopping again
- All products show "Add to cart" buttons

#### 8.2 Verify Order Confirmation Details
**Steps:**
1. Complete a full checkout process successfully
2. On the checkout complete page, verify all displayed elements

**Expected Results:**
- Page heading reads "Checkout: Complete!"
- Pony Express image is displayed
- Thank you heading is visible: "Thank you for your order!"
- Dispatch confirmation message is displayed
- "Back Home" button is present and functional
- No cart badge is visible in header
- Positive user experience with clear success indicators

---

### 9. Navigation Menu

**Seed:** `tests/seed.spec.ts`

#### 9.1 Open Navigation Menu
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click the hamburger menu icon (three horizontal lines) in top left

**Expected Results:**
- Side menu slides in from the left
- Menu displays four options:
  - All Items
  - About
  - Logout
  - Reset App State
- Close button (X) is visible
- Menu overlays the main content
- "All Items" option is highlighted/active

#### 9.2 Close Navigation Menu
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Open the navigation menu
3. Click the X (Close Menu) button

**Expected Results:**
- Side menu slides out/closes
- User remains on the same page
- Full page content is visible again
- Hamburger menu icon is still accessible

#### 9.3 Navigate to All Items
**Steps:**
1. Navigate to any page while logged in (e.g., cart, product detail)
2. Open the navigation menu
3. Click "All Items"

**Expected Results:**
- User is redirected to inventory page
- All products are displayed
- Menu closes automatically
- Page functions normally

#### 9.4 Navigate to About Page
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Open the navigation menu
3. Click "About"

**Expected Results:**
- User is redirected to https://saucelabs.com/ (external site)
- New tab may open depending on implementation
- Sauce Labs corporate website loads
- User session is maintained (can return to demo app)

#### 9.5 Logout from Application
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add items to cart (optional - to verify cart clearing)
3. Open the navigation menu
4. Click "Logout"

**Expected Results:**
- User is redirected to login page (https://www.saucedemo.com/)
- User session is terminated
- Cart is cleared
- Username and password fields are empty
- User must login again to access inventory

#### 9.6 Reset App State
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add multiple items to cart
3. Change sort order to "Price (high to low)"
4. Open the navigation menu
5. Click "Reset App State"

**Expected Results:**
- Cart is cleared (badge disappears)
- All products show "Add to cart" buttons
- User remains logged in
- User remains on current page
- Sort order may reset to default (Name A to Z)
- Menu closes automatically

#### 9.7 Close Menu by Clicking Outside
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Open the navigation menu
3. Click on the main content area (outside the menu)

**Expected Results:**
- Menu closes automatically
- User interaction with main content resumes normally
- No navigation occurs unless user clicked a specific element
- Page state remains unchanged

---

### 10. URL Navigation and Direct Access

**Seed:** `tests/seed.spec.ts`

#### 10.1 Direct Access to Inventory Page When Logged In
**Steps:**
1. Log in as standard_user
2. Note the current session
3. Directly navigate to https://www.saucedemo.com/inventory.html

**Expected Results:**
- Inventory page loads successfully
- All products are displayed
- User session is maintained
- Page functions normally

#### 10.2 Direct Access to Cart Page
**Steps:**
1. Log in as standard_user
2. Add items to cart
3. Directly navigate to https://www.saucedemo.com/cart.html

**Expected Results:**
- Cart page loads successfully
- Previously added items are displayed
- Cart badge shows correct count
- Page functions normally

#### 10.3 Direct Access to Product Detail Page
**Steps:**
1. Log in as standard_user
2. Directly navigate to https://www.saucedemo.com/inventory-item.html?id=4

**Expected Results:**
- Product detail page loads for Sauce Labs Backpack (ID 4)
- Product information is displayed correctly
- "Add to cart" and "Back to products" buttons function
- Cart state is maintained if items were already added

#### 10.4 Direct Access to Checkout Pages Without Login
**Steps:**
1. Ensure user is logged out (clear cookies/session)
2. Directly navigate to https://www.saucedemo.com/checkout-step-one.html

**Expected Results:**
- User is redirected to login page
- Session protection prevents unauthorized access
- User must login to access checkout pages
- Security measures are in place

#### 10.5 Browser Back Button Navigation
**Steps:**
1. Log in as standard_user
2. Navigate through: Inventory → Product Detail → Cart → Checkout Info
3. Click browser back button

**Expected Results:**
- User navigates back to previous page (Cart)
- Page state is preserved
- Cart contents remain unchanged
- Application handles back navigation gracefully

#### 10.6 Browser Forward Button Navigation
**Steps:**
1. Log in as standard_user
2. Navigate through several pages
3. Use browser back button
4. Use browser forward button

**Expected Results:**
- User navigates forward to next page in history
- Page state is preserved
- Application functions normally
- No errors occur during forward navigation

---

### 11. Cart Persistence and State Management

**Seed:** `tests/seed.spec.ts`

#### 11.1 Cart Persistence Across Page Navigation
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to cart
3. Navigate to product detail page
4. Return to inventory
5. Navigate to About page and return
6. Check cart contents

**Expected Results:**
- Cart badge consistently shows "2" across all pages
- Cart contents are preserved during navigation
- Items remain in cart when checking cart page
- No items are lost during page transitions

#### 11.2 Cart State After Logout
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add multiple items to cart
3. Logout via navigation menu
4. Login again as standard_user

**Expected Results:**
- Cart is cleared after logout
- After re-login, cart badge is not visible or shows 0
- User starts with empty cart
- Previous session cart data is not retained

#### 11.3 Multiple Add/Remove Operations
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add "Sauce Labs Backpack" to cart
3. Add "Sauce Labs Bike Light" to cart
4. Remove "Sauce Labs Backpack" from inventory page
5. Add "Sauce Labs Bolt T-Shirt" to cart
6. Navigate to cart page
7. Remove "Sauce Labs Bike Light" from cart page

**Expected Results:**
- Cart badge accurately reflects item count after each operation
- Final cart contains only "Sauce Labs Bolt T-Shirt"
- Cart badge shows "1"
- All add/remove operations work correctly
- UI updates immediately after each action

---

### 12. Edge Cases and Error Scenarios

**Seed:** `tests/seed.spec.ts` (unless otherwise specified)

#### 12.1 Add All Products to Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Click "Add to cart" for all six products

**Expected Results:**
- Cart badge shows "6"
- All products show "Remove" buttons
- Cart page displays all six items
- Order total correctly sums all six product prices
- Checkout process handles multiple items correctly

#### 12.2 Attempt Checkout with Empty Cart
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Ensure cart is empty
3. Directly navigate to https://www.saucedemo.com/cart.html
4. Click "Checkout" button (if available)

**Expected Results:**
- System either prevents checkout with empty cart
- Or allows proceeding but handles gracefully
- User receives appropriate feedback
- No errors occur in console
- Application behavior is predictable

#### 12.3 Special Characters in Checkout Form
**Steps:**
1. Add item to cart and proceed to checkout information page
2. Enter special characters in fields:
   - First Name: "John@#$"
   - Last Name: "Doe<script>alert('test')</script>"
   - Zip Code: "12345-6789"
3. Click "Continue"

**Expected Results:**
- Application handles special characters appropriately
- Either accepts valid characters or shows validation error
- No XSS vulnerabilities are exploited
- Form submission succeeds or fails gracefully with appropriate messaging
- Data is sanitized before processing

#### 12.4 Very Long Input in Checkout Form
**Steps:**
1. Add item to cart and proceed to checkout information page
2. Enter very long strings (200+ characters) in each field
3. Click "Continue"

**Expected Results:**
- Application enforces field length limits
- Either truncates input or shows validation error
- Form remains functional
- No UI breaking occurs
- Error messages are clear if limits are exceeded

#### 12.5 Rapid Add/Remove Actions
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Rapidly click "Add to cart" on same product multiple times
3. Immediately click "Remove" multiple times

**Expected Results:**
- Cart badge updates correctly (should not exceed 1 for same product)
- Button state toggles correctly between "Add to cart" and "Remove"
- No duplicate entries in cart for same product
- Application handles rapid clicks gracefully
- No UI lag or errors occur

#### 12.6 Sort During Checkout Process
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Add items to cart
3. Navigate to cart, then back to inventory using "Continue Shopping"
4. Change sort order
5. Proceed to checkout

**Expected Results:**
- Cart contents remain unchanged after sorting
- Checkout process proceeds normally
- Selected items are displayed in checkout overview
- Sort order does not affect cart or checkout functionality

#### 12.7 Session Timeout Handling
**Steps:**
1. Log in as standard_user
2. Add items to cart
3. Wait for extended period (simulate session timeout if possible)
4. Attempt to navigate or perform action

**Expected Results:**
- Application detects expired session
- User is redirected to login page
- Appropriate message is displayed (if implemented)
- Cart contents may or may not be preserved depending on implementation
- No errors occur in the process

---

### 13. Visual and UI Consistency

**Seed:** `tests/seed.spec.ts`

#### 13.1 Header Consistency Across Pages
**Steps:**
1. Navigate through all pages: inventory, cart, checkout steps, product details
2. Observe header elements on each page

**Expected Results:**
- Header remains consistent across all pages
- "Swag Labs" logo is always visible
- Hamburger menu icon is always accessible
- Shopping cart icon is present on appropriate pages
- Layout does not break on any page

#### 13.2 Footer Consistency Across Pages
**Steps:**
1. Navigate through various pages in the application
2. Scroll to bottom of each page
3. Observe footer content

**Expected Results:**
- Footer is present on all pages
- Social media links (Twitter, Facebook, LinkedIn) are functional
- Copyright notice is displayed: "© 2025 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy"
- Footer layout is consistent
- Links open appropriately (external links)

#### 13.3 Responsive Button States
**Steps:**
1. Navigate to inventory page (logged in as standard_user)
2. Hover over "Add to cart" buttons
3. Click a button and observe state change
4. Hover over "Remove" button

**Expected Results:**
- Buttons show hover state (cursor changes to pointer)
- Visual feedback on hover (color change, styling)
- Button state changes immediately on click
- Button text changes from "Add to cart" to "Remove"
- Consistent button styling across all pages

#### 13.4 Product Image Sizing Consistency
**Steps:**
1. Navigate to inventory page
2. Observe all product images
3. Navigate to product detail page
4. Compare image sizing and quality

**Expected Results:**
- All product images on inventory page are same size
- Images maintain aspect ratio
- Images on detail page are larger/higher quality
- No distortion or stretching occurs
- Images align properly with text content

---

### 14. Different User Types Behavior

**Seed:** Custom seed needed for each user type

#### 14.1 Problem User - Visual Anomalies
**Steps:**
1. Log in as "problem_user" with password "secret_sauce"
2. Navigate to inventory page
3. Observe product images and functionality

**Expected Results:**
- Login is successful
- User can access inventory page
- Visual anomalies may be present (images may be incorrect)
- This is expected behavior for problem user
- Application remains functional despite visual issues
- Document specific anomalies for testing purposes

#### 14.2 Performance Glitch User - Slow Performance
**Steps:**
1. Log in as "performance_glitch_user" with password "secret_sauce"
2. Observe login time
3. Navigate through pages and perform actions
4. Add items to cart and complete checkout

**Expected Results:**
- Login process takes significantly longer (several seconds)
- Page load times may be slower
- Actions may have delays
- All functionality works correctly despite performance issues
- Application remains stable
- Checkout process completes successfully

#### 14.3 Error User - Error Conditions
**Steps:**
1. Log in as "error_user" with password "secret_sauce"
2. Attempt various operations (add to cart, sort, checkout)
3. Document any errors encountered

**Expected Results:**
- Login may succeed but errors may occur during use
- Specific error conditions may be triggered
- Application handles errors gracefully
- User receives appropriate error messages
- Document specific error behaviors for testing purposes

#### 14.4 Visual User - Visual Testing
**Steps:**
1. Log in as "visual_user" with password "secret_sauce"
2. Navigate through all pages
3. Observe visual rendering and layout

**Expected Results:**
- Login is successful
- Visual differences may be present (this is for visual regression testing)
- Functionality remains intact
- Layout may have intentional differences
- Document visual differences for comparison

---

### 15. Payment and Shipping Information Display

**Seed:** `tests/seed.spec.ts`

#### 15.1 Verify Payment Information Display
**Steps:**
1. Complete checkout process to overview page
2. Locate Payment Information section
3. Verify displayed information

**Expected Results:**
- Payment Information section is clearly labeled
- Displays: "Payment Information:"
- Shows payment method: "SauceCard #31337"
- Information is displayed in readable format
- Section is visually distinct from other information

#### 15.2 Verify Shipping Information Display
**Steps:**
1. Complete checkout process to overview page
2. Locate Shipping Information section
3. Verify displayed information

**Expected Results:**
- Shipping Information section is clearly labeled
- Displays: "Shipping Information:"
- Shows shipping method: "Free Pony Express Delivery!"
- Information is displayed in readable format
- Section is visually distinct from payment information

#### 15.3 Verify Tax Calculation Display
**Steps:**
1. Add items with different prices to cart
2. Complete checkout process to overview page
3. Examine Price Total section

**Expected Results:**
- Item total is clearly displayed with dollar amount
- Tax amount is shown separately with dollar amount
- Total (Item total + Tax) is displayed prominently
- All amounts are formatted correctly with $ symbol and 2 decimals
- Calculation is mathematically correct

---

## Test Execution Notes

### Prerequisites
- Valid test environment access to https://www.saucedemo.com/
- Clean browser state (cleared cookies/cache) for each test suite
- Standard browser (Chrome, Firefox, Safari, Edge)
- Internet connectivity

### Test Users Available
- **standard_user**: Normal user with no issues
- **locked_out_user**: User that has been locked out
- **problem_user**: User with visual anomalies
- **performance_glitch_user**: User with slower performance
- **error_user**: User that experiences errors
- **visual_user**: User for visual regression testing
- **Password for all users**: secret_sauce

### Testing Best Practices
1. Always start with a clean slate (logout between test suites if needed)
2. Use the Reset App State feature when needed to clear cart without logging out
3. Verify cart badge count after each add/remove operation
4. Check browser console for JavaScript errors during testing
5. Test on multiple browsers to ensure compatibility
6. Document any unexpected behavior or anomalies
7. Take screenshots of errors or unexpected states for reporting
8. Verify URL changes during navigation to ensure proper routing

### Known Limitations
- Application is a demo and may have intentional bugs (especially with problem_user)
- Cart persistence is session-based only
- No actual payment processing occurs
- External links (About, social media) leave the application
- Limited error recovery mechanisms

### Success Criteria
A test passes when:
- All expected results are achieved
- No console errors occur (unless testing error scenarios)
- UI remains responsive and functional
- Data integrity is maintained throughout user flows
- Navigation works as expected
- Appropriate feedback is provided to user

### Failure Criteria
A test fails when:
- Expected elements are not present or visible
- Functionality does not work as described
- Data loss or corruption occurs
- JavaScript errors appear in console (for standard_user)
- Navigation breaks or redirects incorrectly
- User receives no feedback when action should provide feedback
