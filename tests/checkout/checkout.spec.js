import { test, expect } from '../../fixtures/testFixture.js';
import { uniqueRegistration } from '../../utils/testData.js';
import { paymentCard } from '../../test-data/accounts.js';

async function createLoggedInUser({ page, login, registration }) {
  const account = uniqueRegistration('checkout');
  await login.open();
  await login.beginSignup(account.name, account.email);
  await registration.create(account);
  await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  return account;
}

test.describe('Checkout and Payment', () => {
  test('AE-CHECKOUT-01 - review address and order details', async ({ page, login, registration, productDetails, cart, checkout }) => {
    await createLoggedInUser({ page, login, registration });

    await productDetails.open(1);
    await productDetails.add(2);
    await productDetails.viewCart.click();
    await cart.proceed.click();

    await expect(checkout.addressHeading).toBeVisible();
    await expect(checkout.reviewHeading).toBeVisible();
    await expect(page.getByText('Blue Top', { exact: true })).toBeVisible();
    await expect(page.getByText('Rs. 1000', { exact: true }).last()).toBeVisible();

    await checkout.comment.fill('Please leave this package at reception');
    await expect(checkout.comment).toHaveValue('Please leave this package at reception');
  });

  test('AE-CHECKOUT-02 - place order with test card', async ({ page, login, registration, productDetails, cart, checkout, payment }) => {
    test.setTimeout(60_000);
    await createLoggedInUser({ page, login, registration });

    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.viewCart.click();
    await cart.proceed.click();
    await checkout.placeOrder.click();

    await expect(page).toHaveURL(/\/payment$/);
    await payment.payWithTestCard(paymentCard);

    await expect(page.getByText('Order Placed!', { exact: false })).toBeVisible();
    await expect(page.getByText(/Congratulations! Your order has been confirmed!/)).toBeVisible();
  });

  test('AE-CHECKOUT-03 - reject empty and invalid payment data', async ({ page, login, registration, productDetails, cart, checkout, payment }) => {
    await createLoggedInUser({ page, login, registration });

    await productDetails.open(1);
    await productDetails.add(1);
    await productDetails.viewCart.click();
    await cart.proceed.click();
    await checkout.placeOrder.click();

    await payment.pay.click();
    await expect(page).toHaveURL(/\/payment$/);
    await expect(page.getByText('Order Placed!', { exact: false })).not.toBeVisible();

    await payment.nameOnCard.fill('QA Automation');
    await payment.cardNumber.fill('0000000000000000');
    await payment.cvc.fill('abc');
    await payment.expiryMonth.fill('13');
    await payment.expiryYear.fill('1999');
    await payment.pay.click();

    await expect(page).not.toHaveURL(/\/payment_done$/);
  });
});
