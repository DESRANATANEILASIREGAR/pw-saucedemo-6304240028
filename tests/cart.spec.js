import { test, expect } from './fixtures.js';

test('tambah 2 produk, hapus satu, lalu hapus semua', async ({ loggedIn, inventoryPage }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.removeFromCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toBeHidden();
});

test('urutkan nama Z ke A', async ({ loggedIn, inventoryPage }) => {
  await inventoryPage.sortBy('za');
  const nama = await inventoryPage.itemNames.allTextContents();
  expect(nama).toEqual([...nama].sort().reverse());
});

test('urutkan harga tertinggi ke terendah', async ({ loggedIn, inventoryPage }) => {
  await inventoryPage.sortBy('hilo');
  const teks = await inventoryPage.itemPrices.allTextContents();
  const harga = teks.map((t) => parseFloat(t.replace('$', '')));
  expect(harga).toEqual([...harga].sort((a, b) => b - a));
});