# Home Page and Navigation Test Plan

## Application Overview

Comprehensive browser test plan for the Automation Exercise Home page and navigation modules.

## Test Scenarios

### 1. Home Page and UI

**Seed:** `none`

#### 1.1. Validate Home page loading

**File:** `tests/home-loading.spec.ts`

**Steps:**
  1. Open https://automationexercise.com/ in a fresh browser context.
    - expect: The title is Automation Exercise and the URL is the Home page.
    - expect: The header logo and navigation links render.
    - expect: Category, Brands, Features Items, carousel, and footer are visible or reachable.
  2. Scroll through the page and resize to desktop, tablet, and mobile widths.
    - expect: No key content or controls overlap.
    - expect: Images and text render without horizontal overflow.
    - expect: The layout remains usable at each viewport.
  3. Activate carousel controls and the scroll-to-top control.
    - expect: The carousel changes slides and the page scrolls back to the top.

#### 1.2. Validate Home filters and products

**File:** `tests/home-content.spec.ts`

**Steps:**
  1. Expand Women, Men, and Kids category groups.
    - expect: Subcategory lists open and close.
    - expect: Subcategory links navigate to matching filtered product pages.
  2. Select several Brand links.
    - expect: Each link opens the matching brand product page.
    - expect: Filtered products correspond to the selected brand.
  3. Review featured product cards.
    - expect: Cards show product name and price.
    - expect: Add to cart and View Product controls are visible and usable.

### 2. Header Navigation

**Seed:** `none`

#### 2.1. Verify primary header links

**File:** `tests/header-navigation.spec.ts`

**Steps:**
  1. From Home, click logo, Home, Products, Cart, Signup/Login, Test Cases, API Testing, and Contact Us one at a time.
    - expect: Logo and Home open /.
    - expect: Products opens /products.
    - expect: Cart opens /view_cart.
    - expect: Signup/Login opens /login.
    - expect: Test Cases opens /test_cases.
    - expect: API Testing opens /api_list.
    - expect: Contact Us opens /contact_us.
  2. Click Video Tutorials.
    - expect: An Automation Exercise YouTube page or tab opens.
    - expect: The original page remains usable.
  3. Use browser Back and Forward.
    - expect: Page history restores each module without stale or broken state.
  4. Open a module by direct URL and click Home.
    - expect: The direct route loads with the correct title and content.
    - expect: Home returns to /.

### 3. Products Module

**Seed:** `none`

#### 3.1. Validate product listing and search

**File:** `tests/products-list.spec.ts`

**Steps:**
  1. Open Products from the header.
    - expect: The URL ends in /products.
    - expect: ALL PRODUCTS, search, category, brand, product cards, and footer render.
  2. Search for a valid product name.
    - expect: Only matching products are displayed.
    - expect: The search result remains usable.
  3. Search for a nonexistent product or whitespace.
    - expect: No unrelated products are falsely shown.
    - expect: No application crash occurs.
    - expect: The page gives an empty/no-results state or safely restores the list.
  4. Select category and brand filters.
    - expect: The selected filter opens the correct filtered product view.
    - expect: Displayed products correspond to the selection.

#### 3.2. Validate product detail and add-to-cart

**File:** `tests/product-actions.spec.ts`

**Steps:**
  1. Open a product detail with View Product.
    - expect: Name, category, price, availability, condition, brand, quantity, and Add to cart controls are visible.
  2. Try quantity 0 or a negative value.
    - expect: Invalid quantity is prevented or rejected.
    - expect: No wrong cart line is created.
  3. Set quantity to 2 and add to cart.
    - expect: A success modal appears.
    - expect: Cart contains 2 units of the selected product.
    - expect: View Cart opens the cart.

### 4. Cart Module

**Seed:** `none`

#### 4.1. Validate empty cart

**File:** `tests/cart-empty.spec.ts`

**Steps:**
  1. Open /view_cart in a fresh context.
    - expect: Cart is empty! and a here link to /products are shown.
    - expect: No product rows or totals are misleadingly shown.
  2. Click here.
    - expect: The Products page opens.

#### 4.2. Validate populated cart

**File:** `tests/cart-products.spec.ts`

**Steps:**
  1. Add a product and open Cart.
    - expect: Image, description, price, quantity, total, and delete controls are present.
    - expect: Total equals unit price multiplied by quantity.
  2. Attempt to use invalid quantity or delete the product.
    - expect: Invalid quantity is rejected or handled safely.
    - expect: Deleting removes the row and recalculates totals.
  3. Click Proceed To Checkout while logged out.
    - expect: Register/Login guidance is displayed.
    - expect: No order or payment is falsely confirmed.

### 5. Signup/Login Module

**Seed:** `none`

#### 5.1. Validate Login scenarios

**File:** `tests/login.spec.ts`

**Steps:**
  1. Submit empty or malformed login fields.
    - expect: Required or email validation prevents login.
    - expect: No account state or success message appears.
  2. Submit valid-format but unregistered credentials.
    - expect: Incorrect email/password feedback appears.
    - expect: The user remains logged out.
  3. Log in with valid test credentials and then log out.
    - expect: Logged in as ... and Logout appear after login.
    - expect: Logout removes the authenticated state.

#### 5.2. Validate Signup scenarios

**File:** `tests/signup.spec.ts`

**Steps:**
  1. Submit empty or malformed signup fields.
    - expect: Required or email validation prevents signup.
    - expect: No account is created.
  2. Submit an already registered email.
    - expect: Duplicate registration is rejected or clearly reported.
    - expect: No duplicate account is created.
  3. Submit unique name and email, then complete valid account details.
    - expect: Registration page opens after initial signup.
    - expect: Valid submission creates the account and shows a success/continue state.
    - expect: Header displays Logged in as ... and Logout.
  4. Submit registration with missing required details.
    - expect: The form blocks submission and no account-created confirmation appears.

### 6. Contact Us Module

**Seed:** `none`

#### 6.1. Validate Contact Us form

**File:** `tests/contact-us.spec.ts`

**Steps:**
  1. Open /contact_us from the header.
    - expect: Get In Touch and Feedback For Us render.
    - expect: Name, Email, Subject, Message, Choose File, and Submit controls are present.
  2. Submit empty fields or malformed email.
    - expect: Required and email validation prevents submission.
    - expect: No success confirmation appears.
  3. Submit valid fields without a file.
    - expect: The form submits successfully and shows success confirmation.
    - expect: The success state is usable.
  4. Submit valid fields with a valid file and with an invalid/oversized file.
    - expect: Valid upload submits successfully.
    - expect: Invalid or oversized upload is rejected or handled without crashing.
  5. Click feedback@automationexercise.com.
    - expect: A mail handler opens with the mailto address.

### 7. Footer and Subscription

**Seed:** `none`

#### 7.1. Validate footer layout

**File:** `tests/footer.spec.ts`

**Steps:**
  1. Scroll to the footer on the Home and internal pages.
    - expect: Subscription and copyright render consistently.
    - expect: Copyright © 2021 All rights reserved is visible.
    - expect: No footer control overlaps content.
  2. Exercise footer links and scroll-to-top.
    - expect: Valid links open usable destinations.
    - expect: Scroll-to-top returns to the header.

#### 7.2. Validate subscription scenarios

**File:** `tests/subscription.spec.ts`

**Steps:**
  1. Submit with an empty email field.
    - expect: Required-field or native email validation blocks submission.
    - expect: No success message appears.
  2. Submit invalid-email or a domain-less address.
    - expect: Invalid email is rejected.
    - expect: No successfully subscribed message appears.
  3. Submit a valid unique email.
    - expect: The subscription is accepted.
    - expect: A success message such as You have been successfully subscribed! appears.
  4. Submit the same address twice.
    - expect: Duplicate subscription is handled clearly without crashing.
    - expect: No duplicate account or false state is reported.
  5. Resize the page while the subscription form is visible.
    - expect: The email field and submit button remain usable and aligned.
    - expect: No horizontal overflow occurs.
