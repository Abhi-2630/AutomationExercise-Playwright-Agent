# Automation Exercise Test Plan

## Application Overview

Comprehensive exploratory and functional test plan for https://automationexercise.com/, covering home navigation, authentication and registration, catalog and product details, cart and checkout, payment, contact, subscription, and important edge cases. The application should be tested from a fresh browser session unless the scenario explicitly defines a logged-in or populated-cart precondition.

## Test Scenarios

### 1. Home and Global Navigation

**Seed:** ``

#### 1.1. AE-HOME-01 - Verify home page loads and primary modules are available

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open https://automationexercise.com/ in a fresh browser session.
    - expect: The Home page loads without application-level errors.
    - expect: The header displays Home, Products, Cart, Signup / Login, Test Cases, API Testing, Video Tutorials, and Contact us.
    - expect: The Category and Brands sidebars, Features Items, recommended items, subscription area, and footer are visible.
  2. Activate each primary header navigation item one at a time and return to Home.
    - expect: Each link opens the corresponding module/page and URL.
    - expect: No broken images, missing headings, or unexpected blank page appear.

#### 1.2. AE-HOME-02 - Verify carousel and featured/recommended item navigation

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. On the Home page, use the carousel next/previous controls.
    - expect: The carousel changes slides and controls remain usable.
    - expect: Slides do not leave the page in an inconsistent state.
  2. Browse the Features Items and recommended items sections.
    - expect: Items display image, name/price/add actions where supported.
    - expect: Recommended-item controls cycle through available products without JavaScript errors.

#### 1.3. AE-HOME-03 - Verify category and brand filtering

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Expand Women, Men, and Kids categories and select a subcategory.
    - expect: The subcategory expands and opens a filtered product list.
    - expect: Only products belonging to the selected category/subcategory are shown.
  2. Select each available brand filter.
    - expect: The URL reflects the brand route and products from the selected brand are displayed.
    - expect: The selected brand result set is consistent across repeated visits.

#### 1.4. AE-HOME-04 - Verify subscription with valid email

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Scroll to Subscription.
    - expect: The email textbox and subscribe button are visible.
  2. Enter a syntactically valid unique email and submit.
    - expect: A success confirmation is displayed.
    - expect: The email is accepted without an application error.

#### 1.5. AE-HOME-05 - Verify subscription negative validation

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Submit the Subscription form with an empty email.
    - expect: The browser/form prevents submission and indicates that email is required.
  2. Submit malformed values such as name, test@, and test@example.
    - expect: The browser/form rejects malformed email values.
    - expect: No success confirmation appears.

#### 1.6. AE-CONTACT-01 - Submit Contact Us form successfully

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open Contact us.
    - expect: Name, Email, Subject, Message, file upload, and Submit controls are available.
  2. Enter valid name, email, subject, and message; attach a valid small text/image file; submit.
    - expect: The form submits successfully.
    - expect: A success status message is displayed.
    - expect: The user can return to the Home page.

#### 1.7. AE-CONTACT-02 - Verify Contact Us required-field and invalid-email handling

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Submit the Contact Us form with all fields empty.
    - expect: Required fields are not submitted and validation feedback is shown.
  2. Fill required fields but enter an invalid email address.
    - expect: Submission is rejected or the browser displays email-format validation.
    - expect: No success message appears.
  3. Attempt to upload an unsupported/oversized file, if the environment permits.
    - expect: The application or browser handles the file without crashing.
    - expect: The scenario documents whether size/type restrictions are enforced.

### 2. Authentication and Registration

**Seed:** ``

#### 2.1. AE-AUTH-01 - Register a new account successfully

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open Signup / Login.
    - expect: Login and New User Signup sections are both visible.
  2. Enter a unique name and a syntactically valid unique email, then click Signup.
    - expect: The Enter Account Information page opens.
    - expect: Name is prefilled and Email is shown but disabled.
  3. Select title, fill required password/account/address fields, optionally select DOB/newsletter/options, and click Create Account.
    - expect: Account is created successfully.
    - expect: The success page confirms account creation.
    - expect: The logged-in state is indicated by Logged in as <Name>.
  4. Continue and open Logout or Delete Account.
    - expect: For cleanup, account can be deleted; Delete Account confirmation is shown and account is removed.

#### 2.2. AE-AUTH-02 - Reject duplicate registration email

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Register or identify an existing account email.
    - expect: An existing account is available for the negative test.
  2. On New User Signup, enter a name and the existing email, then click Signup.
    - expect: Registration is rejected.
    - expect: An appropriate 'Email Address already exist!' message is shown.
    - expect: No account duplicate or bypass is created.

#### 2.3. AE-AUTH-03 - Validate initial signup fields

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Click Signup with both Name and Email empty.
    - expect: The form prevents submission and required fields are flagged.
  2. Enter only a name or only an email.
    - expect: Submission requires both fields.
    - expect: Malformed email values are rejected by browser or application validation.

#### 2.4. AE-AUTH-04 - Validate full registration required fields

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open the full registration form with unique signup data.
    - expect: Account and Address Information sections are visible.
  2. Submit with Password, First name, Last name, Address, State, City, Zipcode, and Mobile Number empty.
    - expect: The browser or application prevents creation.
    - expect: No account success page is shown.
    - expect: Required fields remain identifiable to the tester.
  3. Fill only required fields with invalid or boundary-like values.
    - expect: Valid country/zip/mobile formats are not silently accepted as documented by the application; at minimum no success occurs for clearly incomplete data.

#### 2.5. AE-AUTH-05 - Login successfully with valid credentials

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open Signup / Login.
    - expect: Login form is displayed.
  2. Enter valid credentials for a known test account and click Login.
    - expect: The user is logged in.
    - expect: Header changes to Logout and Delete Account options.
    - expect: A 'Logged in as <Name>' message is displayed.

#### 2.6. AE-AUTH-06 - Reject invalid login credentials

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Submit an unregistered email with any password.
    - expect: Login is rejected.
    - expect: 'Your email or password is incorrect!' is displayed.
    - expect: The user remains unauthenticated.
  2. Submit a registered email with an incorrect password.
    - expect: Login is rejected and the same safe error is displayed.
    - expect: No sensitive account details are exposed.
  3. Submit empty or malformed credentials.
    - expect: Browser/application validation prevents access.
    - expect: No authenticated header state appears.

#### 2.7. AE-AUTH-07 - Logout and session protection

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Log in successfully, then click Logout.
    - expect: The session ends.
    - expect: The Login page is shown and public header navigation is restored.
    - expect: Login is required for protected account actions.
  2. Use browser Back after logout and access account-only routes if reachable.
    - expect: No authenticated account state remains usable.
    - expect: Protected data/actions require reauthentication.

#### 2.8. AE-AUTH-08 - Delete account successfully

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Log in with a disposable test account.
    - expect: Delete Account is available.
  2. Click Delete Account.
    - expect: Account deletion is confirmed.
    - expect: The user is logged out.
    - expect: A subsequent login with deleted credentials fails.

### 3. Products and Product Details

**Seed:** ``

#### 3.1. AE-PROD-01 - Verify all-products catalog

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open Products.
    - expect: All Products heading is visible.
    - expect: Product cards show image, name, price, Add to cart, and View Product.
  2. Scroll through the complete catalog.
    - expect: Cards remain aligned and no broken product images or duplicate identifiers are visible.
    - expect: No application-level console/runtime failure is introduced.

#### 3.2. AE-PROD-02 - Search for an existing product

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Enter an existing product name such as Blue Top in Search Product and submit.
    - expect: Searched Products heading appears.
    - expect: Matching products are displayed.
    - expect: Nonmatching products are not displayed.
  2. Search with lower-case or mixed-case text.
    - expect: Search behavior is consistent and documented; matching should not be dependent on one exact case if case-insensitive.

#### 3.3. AE-PROD-03 - Search for no-match and edge values

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Search for a unique string that cannot match any product.
    - expect: No matching products are displayed.
    - expect: The page remains usable and does not show success or stale results.
  2. Search with an empty query, spaces, or special characters.
    - expect: Application handles the input without crashing.
    - expect: Unexpected SQL/script execution is prevented.
    - expect: The result set remains logically consistent.

#### 3.4. AE-PROD-04 - Filter by category and brand

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Select a Women subcategory.
    - expect: Only products in that subcategory are shown.
    - expect: Heading/URL identifies the filter.
  2. Select a brand such as Polo or H&M.
    - expect: Only products for that brand are shown.
    - expect: Counts/visible cards correspond to the selected brand.

#### 3.5. AE-PROD-05 - Verify product details

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open product 1 details or select the first product through View Product.
    - expect: Product name, category, price, quantity control, Add to cart, availability, condition, and brand are visible.
  2. Verify the product name/category/price against the catalog card.
    - expect: Details and catalog values match.
    - expect: Quantity defaults to 1 and accepts a valid positive quantity.

#### 3.6. AE-PROD-06 - Verify quantity boundaries

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Set quantity to 1 and add it to cart.
    - expect: One unit is added and cart totals equal unit price.
  2. Set quantity to a positive value such as 5 and add it.
    - expect: Five units are added or existing quantity is increased consistently.
    - expect: Cart line total equals unit price multiplied by quantity.
  3. Set quantity to 0, negative, blank, or a nonnumeric value if browser permits.
    - expect: Invalid quantity is rejected or normalized safely.
    - expect: Cart is not created with a negative or zero-quantity line.

#### 3.7. AE-PROD-07 - Submit and validate product review

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open a product details page and scroll to Write Your Review.
    - expect: Name, Email, Review, and Submit controls are present.
  2. Submit a complete valid review.
    - expect: A success response is displayed.
    - expect: No application error or duplicate submission occurs.
  3. Submit empty fields and malformed email values.
    - expect: Submission is rejected or validation feedback is shown.
    - expect: No success confirmation appears.

### 4. Cart and Checkout

**Seed:** ``

#### 4.1. AE-CART-01 - Add product and open cart

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. From a product card or details page, click Add to cart.
    - expect: An Added confirmation/modal appears.
    - expect: The modal offers View Cart and Continue Shopping.
  2. Click View Cart.
    - expect: The Shopping Cart page contains the product, unit price, quantity, and total.
    - expect: Quantity and total calculations are correct.

#### 4.2. AE-CART-02 - Continue shopping from add-to-cart modal

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Add a product and click Continue Shopping.
    - expect: The modal closes.
    - expect: The user remains on the current page.
    - expect: The cart retains the added item.
  2. Open Cart.
    - expect: The item count and line data include the retained item.

#### 4.3. AE-CART-03 - Remove item from cart

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Add at least one product and open Cart.
    - expect: The remove control is available for the line item.
  2. Click the remove control for the item.
    - expect: The item is removed.
    - expect: The cart becomes empty or recalculates remaining items to a valid total.
    - expect: An appropriate empty-cart state is displayed if applicable.

#### 4.4. AE-CART-04 - Verify duplicate-add quantity behavior

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Add the same product once.
    - expect: The product appears once in the cart with quantity 1.
  2. Navigate back and add the same product again.
    - expect: The application either increments the existing quantity or creates a consistent duplicate line.
    - expect: Cart quantity and total match the final state and no hidden units are lost.

#### 4.5. AE-CART-05 - Open checkout from guest and logged-in states

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. With a nonempty cart and no session, click Proceed To Checkout.
    - expect: A login/register prompt or modal is shown.
    - expect: No order is placed without authentication unless guest checkout is intentionally supported.
  2. Log in or register and repeat checkout.
    - expect: Address Details and Review Your Order sections are available.
    - expect: Billing and delivery address details match the account.

#### 4.6. AE-CART-06 - Empty-cart checkout protection

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Start with an empty cart and open /view_cart.
    - expect: No orderable product lines appear.
    - expect: Checkout is unavailable or redirects safely.
  2. Try direct navigation to /checkout or /payment with an empty cart.
    - expect: The route does not place or show a valid order.
    - expect: The user is redirected to Cart/Login or shown an appropriate state.
    - expect: No server crash or misleading success occurs.

#### 4.7. AE-CHECKOUT-01 - Review addresses and order

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Log in and place a cart in checkout.
    - expect: Delivery and billing address headings and account address details are visible.
    - expect: Review Your Order lists the correct products, quantities, prices, and total.
  2. Add an order comment and change browser height/width.
    - expect: Comment is accepted in the checkout order form.
    - expect: Layout remains usable and no values are lost.

#### 4.8. AE-CHECKOUT-02 - Place order with payment

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Complete checkout and click Place Order.
    - expect: Payment page opens.
    - expect: Name on Card, Card Number, CVC, expiration month/year, and Pay and Confirm Order are visible.
  2. Enter valid test card data and submit.
    - expect: The order confirmation/success page is shown.
    - expect: An order confirmation message is present.
    - expect: The cart is cleared after successful placement.

#### 4.9. AE-CHECKOUT-03 - Reject invalid payment data

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Submit payment with empty card fields.
    - expect: Submission is blocked or clear validation is shown.
    - expect: No success confirmation or cart clearance occurs.
  2. Submit invalid card number, CVC, or expiration values.
    - expect: Invalid data is rejected or documented safely.
    - expect: No false success is shown.
  3. Submit valid-format but clearly expired or impossible values.
    - expect: The system validates or safely rejects them.
    - expect: No order success is reported.

#### 4.10. AE-CART-07 - Cart persistence across navigation and session

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Add items, navigate through Products, Home, and back to Cart.
    - expect: Cart contents are retained for the session.
    - expect: Prices, quantities, and totals remain consistent.
  2. Refresh the Cart page and start a new browser tab/session.
    - expect: Known session persistence behavior is consistent.
    - expect: A new anonymous session should not expose another session's cart.

### 5. Test Cases, API, External Links, and Cross-cutting Quality

**Seed:** ``

#### 5.1. AE-MODULE-01 - Verify Test Cases module

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open Test Cases.
    - expect: The Test Cases page loads and lists practice scenarios with readable headings.
    - expect: Core actions and links are not broken.

#### 5.2. AE-MODULE-02 - Verify API Testing module

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Open API Testing.
    - expect: The API practice list loads.
    - expect: Available API method/request information is accessible without an application crash.
  2. Open a few API endpoint definitions.
    - expect: Parameters and endpoint details, if shown, are complete enough for test planning.
    - expect: The page does not navigate unexpectedly.

#### 5.3. AE-MODULE-03 - Verify external Video Tutorials link

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Select Video Tutorials.
    - expect: The YouTube destination opens or a valid external navigation is triggered.
    - expect: The original application is not broken by the external link.

#### 5.4. AE-XCUT-01 - Back, refresh, and direct URL behavior

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Navigate through Login, Products, Product Details, Cart, and Checkout; use browser Back and Refresh.
    - expect: State is not duplicated unexpectedly.
    - expect: Back/refresh do not trigger stale checkout, repeated order, or logout inconsistencies.
  2. Open direct URLs for product details and protected routes in a fresh session.
    - expect: Public product routes remain accessible.
    - expect: Protected actions/routes do not expose account or order data without valid state.

#### 5.5. AE-XCUT-02 - Responsive layout smoke test

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Repeat Home, Products, product details, login, cart, checkout, and contact at desktop, tablet, and mobile widths.
    - expect: No horizontal overflow or inaccessible controls.
    - expect: Forms remain usable and text is not clipped.
    - expect: Navigation adapts or remains available.

#### 5.6. AE-XCUT-03 - Input and security edge cases

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Enter HTML/script-looking text in Name, search, message, and review fields.
    - expect: No script executes.
    - expect: Input is rendered safely or encoded.
    - expect: No application crash or unexpected request occurs.
  2. Enter very long strings and repeated whitespace.
    - expect: The application handles length safely and does not corrupt layout or data.
    - expect: No unbounded storage or server error is observed.

#### 5.7. AE-XCUT-04 - Accessibility smoke test

**File:** `specs/automation-exercise-test-plan.md`

**Steps:**
  1. Tab through Home, Login, Registration, Products, Product Details, Cart, and Checkout.
    - expect: Interactive controls receive visible keyboard focus.
    - expect: Fields have usable labels/placeholders.
    - expect: Primary actions can be activated using the keyboard.
  2. Use a basic browser accessibility/contrast check.
    - expect: Critical actions and form fields are identifiable.
    - expect: Text contrast and landmark structure meet reasonable usability expectations.
