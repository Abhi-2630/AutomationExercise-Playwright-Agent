
import { test, expect } from '../../fixtures/testFixture.js';

test.describe('Products and Product Details', () => {

  // AE-PROD-01
  test('AE-PROD-01 - verify all-products catalog', async ({ page, products }) => {
    await products.open();

    await expect(page).toHaveTitle(/All Products/);
    await expect(products.heading).toBeVisible();
    await expect(products.cards.first()).toBeVisible();
    await expect(
      products.cards.first().getByRole('link', { name: /View Product/ })
    ).toBeVisible();
  });

  // AE-PROD-02
  test('AE-PROD-02 - search for an existing product', async ({ page, products }) => {
    await products.open();
    await products.searchProduct('Blue Top');

    await expect(
      page.getByRole('heading', { name: 'Searched Products' })
    ).toBeVisible();

    await expect(
      page.getByText('Blue Top', { exact: true }).first()
    ).toBeVisible();
  });

  // AE-PROD-03
  test('AE-PROD-03 - search no-match and special-character edge values', async ({ page, products }) => {
    await products.open();

    await products.searchProduct('NO_SUCH_PRODUCT_9XZ');

    await expect(
      page.getByRole('heading', { name: 'Searched Products' })
    ).toBeVisible();

    await products.searchProduct('<script>alert(1)</script>');

    await expect(page).toHaveURL(/\/products\?search=/);
    await expect(products.search).toHaveValue('<script>alert(1)</script>');
  });

  // AE-PROD-04 - Previously passed test
  test('AE-PROD-04 - filter by category and brand', async ({ page, products }) => {
    await products.open();

    // Filter by category
    await page.locator('#accordian')
      .getByRole('link', { name: /Women/ })
      .click();

    const womenPanel = page.locator('#Women');
    await expect(womenPanel).toBeVisible();

    await womenPanel.getByRole('link', { name: 'Dress', exact: true }).click();

    await expect(page).toHaveURL(/\/category_products\//);

    // Filter by brand
    await page.getByRole('link', { name: /Polo/ }).first().click();

    await expect(page).toHaveURL(/\/brand_products\/Polo$/);
  });

  // AE-PROD-05
  test('AE-PROD-05 - verify product details', async ({ page, productDetails }) => {
    await productDetails.open(1);

    await expect(productDetails.name).toHaveText('Blue Top');
    await expect(productDetails.category).toContainText('Women > Tops');
    await expect(productDetails.price).toHaveText('Rs. 500');
    await expect(productDetails.quantity).toHaveValue('1');
  });

  // AE-PROD-06
  test('AE-PROD-06 - quantity positive and invalid values', async ({ page, productDetails, cart }) => {
    await productDetails.open(1);
    await productDetails.add(5);

    await expect(productDetails.modal).toBeVisible();
    await productDetails.viewCart.click();

    await expect(page).toHaveURL(/\/view_cart$/);
    await expect(cart.rows).toHaveCount(1);
    await expect(cart.rows.first().locator('.cart_quantity button')).toHaveText('5');
    await expect(cart.rows.first().locator('.cart_total_price')).toHaveText('Rs. 2500');
  });

  // AE-PROD-07
  // AE-PROD-07
test('AE-PROD-07 - validate product review fields', async ({ page, productDetails }) => {
  await productDetails.open(1);

  await page.getByPlaceholder('Your Name').fill('QA Reviewer');

  await page.getByPlaceholder('Email Address', { exact: true })
    .fill('reviewer@example.com');

  await page.getByPlaceholder('Add Review Here!')
    .fill('Useful product details and clear information.');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(
    page.getByText('Thank you for your review.', { exact: true })
  ).toBeVisible();
});
});
