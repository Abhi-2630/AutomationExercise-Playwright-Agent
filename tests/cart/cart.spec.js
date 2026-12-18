import { test, expect } from '../../fixtures/testFixture.js';

test.describe('Cart', () => {
  test('AE-CART-01 - add product and open cart', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(1);

    await expect(productDetails.modal).toContainText('Your product has been added to cart');
    await expect(productDetails.viewCart).toBeVisible();
    await expect(productDetails.continueShopping).toBeVisible();

    await productDetails.viewCart.click();
    await expect(page).toHaveURL(/\/view_cart$/);
    await expect(cart.rows).toHaveCount(1);
    await expect(cart.rows.first()).toContainText('Blue Top');
    await expect(cart.rows.first().locator('.cart_total_price')).toHaveText('Rs. 500');
  });

  test('AE-CART-02 - continue shopping after add-to-cart', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.continueShopping.click();

    await expect(productDetails.modal).not.toBeVisible();
    await expect(page).toHaveURL(/\/product_details\/1$/);
    await cart.open();
    await expect(cart.rows).toHaveCount(1);
  });

  test('AE-CART-03 - remove item from cart', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.viewCart.click();

    await cart.removeFirst();
    await expect(cart.rows).toHaveCount(0);
  });

  test('AE-CART-04 - adding same product twice keeps cart consistent', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.continueShopping.click();
    await productDetails.add(1);
    await productDetails.viewCart.click();

    await expect(cart.rows).toHaveCount(1);
    await expect(cart.rows.first().locator('.cart_quantity button')).toHaveText('2');
    await expect(cart.rows.first().locator('.cart_total_price')).toHaveText('Rs. 1000');
  });

  test('AE-CART-05 - guest checkout requires login or registration', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.viewCart.click();

    await cart.proceed.click();
    await expect(page.getByText('Register / Login account to proceed')).toBeVisible();
  });

  test('AE-CART-06 - empty cart and direct checkout protection', async ({ page, cart }) => {
    await cart.open();
    await expect(cart.rows).toHaveCount(0);

    await page.goto('/checkout', { waitUntil: 'domcontentloaded' });
    await expect(page).not.toHaveURL(/\/payment$/);
  });

  test('AE-CART-07 - cart persists across navigation and refresh', async ({ page, productDetails, cart, products }) => {
    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.viewCart.click();

    await products.open();
    await cart.open();
    await page.reload();

    await expect(cart.rows).toHaveCount(1);
    await expect(cart.rows.first()).toContainText('Blue Top');
  });
});
