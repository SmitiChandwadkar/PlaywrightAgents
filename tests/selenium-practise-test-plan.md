# GreenKart Selenium Practise Test Plan

## Application Overview

Functional test plan for the GreenKart storefront at https://rahulshettyacademy.com/seleniumPractise/#/. The plan covers catalog rendering and search, quantity controls, cart totals and removal, checkout/coupon behavior, and the Top Deals table. Each scenario is independent and starts from a fresh storefront/cart state; tests that need a populated cart build it within the scenario. The related checkout state is exercised using the visible product catalog and country/terms controls.

## Test Scenarios

### 1. Catalog and cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Render catalog products and empty cart summary

**File:** `tests/catalog-and-cart/catalog-basics.spec.ts`

**Steps:**
  1. Start from a fresh browser state and navigate to https://rahulshettyacademy.com/seleniumPractise/#/.
    - expect: The GreenKart storefront loads with the product catalog, search field, Top Deals link, and Cart control.
  2. Inspect the initial cart summary and representative product cards, including Brocolli - 1 Kg.
    - expect: The cart shows 0 items and a total of 0.
    - expect: Each visible product card shows a product name, price, quantity input initially set to 1, decrement/increment controls, and an ADD TO CART button.

#### 1.2. Filter catalog by matching and unmatched search terms

**File:** `tests/catalog-and-cart/product-search.spec.ts`

**Steps:**
  1. Start from a fresh storefront state and enter Mango in the catalog search field.
    - expect: Only matching catalog products remain visible, including Mango - 1 Kg.
  2. Replace the query with xyz-not-a-product.
    - expect: The product cards are replaced by the empty-search state with the message Sorry, no products matched your search! and guidance to enter another keyword.
  3. Clear the search field.
    - expect: The full product catalog is restored.

#### 1.3. Adjust product quantity and verify decrement boundary

**File:** `tests/catalog-and-cart/quantity-controls.spec.ts`

**Steps:**
  1. Start from a fresh storefront and locate the Brocolli - 1 Kg card.
    - expect: Its quantity input initially shows 1.
  2. Use the increment control once, then use the decrement control once.
    - expect: The displayed quantity changes from 1 to 2, then returns to 1.
  3. Use the decrement control while the quantity is 1.
    - expect: The quantity does not become negative or blank; the control enforces the product's minimum quantity behavior.

#### 1.4. Add products with selected quantities and verify cart totals

**File:** `tests/catalog-and-cart/add-to-cart.spec.ts`

**Steps:**
  1. Start from a fresh storefront, increment Brocolli quantity to 2, and click its ADD TO CART button.
    - expect: The cart item count and total update to 2 items and ₹240 for Brocolli at ₹120 each.
  2. Open the cart dropdown.
    - expect: The cart lists Brocolli - 1 Kg with quantity 2 Nos. and line total ₹240, and offers PROCEED TO CHECKOUT.
  3. Return to the catalog, set Cauliflower quantity to 1, and add it to the cart.
    - expect: The cart contains both products; the item count is 3 and the total is ₹300 (₹240 + ₹60).

#### 1.5. Remove cart items and handle the empty cart

**File:** `tests/catalog-and-cart/cart-removal.spec.ts`

**Steps:**
  1. Start from a fresh storefront, add one Brocolli to the cart, and open the cart dropdown.
    - expect: The cart contains the Brocolli row and the row's remove control.
  2. Remove Brocolli using its row remove control.
    - expect: The removed product disappears and the cart item count and total return to zero.
  3. Open the empty cart dropdown.
    - expect: An empty-cart state is shown and checkout cannot proceed with no items.

### 2. Checkout and promotions

**Seed:** `tests/seed.spec.ts`

#### 2.1. Reject an invalid promo code without changing order totals

**File:** `tests/checkout/invalid-promo-code.spec.ts`

**Steps:**
  1. Start from a fresh storefront, add 2 Brocolli units, open the cart, and proceed to checkout.
    - expect: Checkout shows Brocolli quantity 2, unit price 120, line total 240, one item type, and total amount 240.
  2. Enter NOT_A_VALID_CODE in the promo code field and select Apply.
    - expect: The checkout shows Invalid code ..! or equivalent clear invalid-code feedback.
    - expect: The discount remains 0% and the total after discount remains 240.

#### 2.2. Complete checkout with a selected country and accepted terms

**File:** `tests/checkout/complete-order.spec.ts`

**Steps:**
  1. Start from a fresh storefront, add one Brocolli to the cart, open the cart, select PROCEED TO CHECKOUT, then select Place Order.
    - expect: The country step displays a country selector, Terms & Conditions checkbox/link, and Proceed control.
  2. Select India and attempt to proceed without accepting Terms & Conditions.
    - expect: The order is not completed while the terms checkbox is unchecked; the user remains on the country step and receives clear validation feedback.
  3. Accept Terms & Conditions and select Proceed.
    - expect: A successful order confirmation appears and offers a Home link.

#### 2.3. Prevent checkout completion without country and terms

**File:** `tests/checkout/country-step-validation.spec.ts`

**Steps:**
  1. Start from a fresh storefront, add one product, and navigate through the cart to the country step.
    - expect: The country selector starts at Select and the Terms & Conditions checkbox is unchecked.
  2. Select Proceed without choosing a country or accepting the terms.
    - expect: The order is not submitted and the user remains on the country step with a clear prompt to satisfy the missing requirements.

### 3. Top Deals

**Seed:** `tests/seed.spec.ts`

#### 3.1. Sort offers and navigate table pages

**File:** `tests/offers/offers-table.spec.ts`

**Steps:**
  1. Start from a fresh browser state and navigate to https://rahulshettyacademy.com/seleniumPractise/#/offers.
    - expect: The offers table shows product name, price, and discount price columns, with pagination and a Page size selector.
  2. Select the Veg/fruit name column header once, then select it again.
    - expect: The table announces ascending order and then descending order; rows follow the selected order.
  3. Navigate to page 2 and then use First to return to page 1.
    - expect: The active page indicator updates and the visible rows change with the selected page, then return to the first page.
  4. Change Page size from 5 to 10.
    - expect: The table shows up to 10 rows per page and pagination reflects the new page size.

#### 3.2. Filter offers by text and handle no matches

**File:** `tests/offers/offers-search.spec.ts`

**Steps:**
  1. Start from a fresh browser state and navigate to the Top Deals route.
    - expect: The offers table and Search field are visible.
  2. Enter Apple in the Search field.
    - expect: Matching rows are shown; Apple and substring matches such as Pineapple are included.
  3. Replace the query with xyz-not-a-product.
    - expect: No offer rows match the query and the table communicates an empty result without unrelated rows.
  4. Clear the Search field.
    - expect: The full offers table is restored.
