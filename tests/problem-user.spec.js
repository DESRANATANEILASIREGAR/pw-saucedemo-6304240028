import { test, expect, PASSWORD } from './fixtures.js';

for (const user of ['standard_user', 'problem_user']) {
  test.describe(`Alur belanja: ${user}`, () => {
    test.beforeEach(async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user, PASSWORD);
    });

    test('urutkan harga dari termurah', async ({ inventoryPage }) => {
      // Bug diharapkan pada problem_user (isi alasan sesuai temuanmu)
      test.fail(user === 'problem_user', 'Bug: pengurutan harga tidak bekerja untuk problem_user');
      await inventoryPage.sortBy('lohi');
      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      expect(harga).toEqual([...harga].sort((a, b) => a - b));
    });

    test('isi form checkout sampai Overview', async ({ inventoryPage, cartPage, checkoutPage, page }) => {
      // Bug diharapkan pada problem_user (isi alasan sesuai temuanmu)
      test.fail(user === 'problem_user', 'Bug: form checkout tidak menyimpan isian dengan benar');
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation({ firstName: 'Budi', lastName: 'Santoso', postalCode: '28711' });
      await expect(page).toHaveURL(/checkout-step-two/);
    });
  });
}