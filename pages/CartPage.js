import { BasePage } from './BasePage.js';
export class CartPage extends BasePage { constructor(page) { super(page); this.rows = page.locator('#cart_info_table tbody tr'); this.proceed = page.getByText('Proceed To Checkout', { exact: false }); } async open() { await this.goto('/view_cart'); } async removeFirst() { await this.rows.first().locator('.cart_quantity_delete').click(); } }
