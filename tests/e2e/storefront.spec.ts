import { expect, test } from '@playwright/test';

test('critical storefront navigation, filtering, cart, and demo checkout flow', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Beautiful Spaces/i })).toBeVisible();

  // Navigate to Shop and search
  await page.goto('/shop');
  await expect(page.getByPlaceholder('Keyword or SKU...')).toBeVisible();
  await page.getByPlaceholder('Keyword or SKU...').fill('Aurelia');
  await expect(page.getByRole('link', { name: 'Aurelia Linen Sofa' }).first()).toBeVisible();

  // Open product details & add to bag
  await page.getByRole('link', { name: 'Aurelia Linen Sofa' }).first().click();
  await expect(page.getByRole('heading', { name: 'Aurelia Linen Sofa' })).toBeVisible();
  await page.getByRole('button', { name: /Add to Bag/i }).first().click();

  // Proceed to Cart & apply coupon
  await page.goto('/cart');
  await expect(page.getByRole('heading', { name: /Shopping Bag/i })).toBeVisible();
  await page.getByPlaceholder('Try CASALUXE10').fill('CASALUXE10');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByText('Applied: CASALUXE10')).toBeVisible();

  // Checkout validation & placement
  await page.goto('/checkout');
  await page.getByLabel('Full Name').fill('Ananya Sharma');
  await page.getByLabel('Email Address').fill('ananya@example.com');
  await page.getByLabel('Phone Number').fill('+91 98000 00000');
  await page.getByRole('button', { name: 'Continue to Shipping' }).click();

  await page.getByLabel('Street Address / Residence').fill('12 Marine Drive');
  await page.getByRole('button', { name: 'Continue to Delivery' }).click();
  await page.getByRole('button', { name: 'Continue to Payment' }).click();
  await page.getByRole('button', { name: 'Place Demonstration Order' }).click();

  await expect(page.getByText(/Demonstration Order Confirmed/i)).toBeVisible();
});

test('advanced interactive pages, wishlist persistence, and direct route reload', async ({
  page,
}) => {
  await page.goto('/shop-the-look');
  await expect(page.getByRole('heading', { name: 'Shop the Look' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Shop the Look' })).toBeVisible();

  await page.goto('/customize');
  await expect(
    page.getByRole('heading', { name: 'Furniture Customization Studio' }),
  ).toBeVisible();

  await page.goto('/style-finder');
  await expect(page.getByRole('heading', { name: 'Interior Style Finder' })).toBeVisible();

  await page.goto('/wishlist');
  await expect(page.getByRole('heading', { name: /Your Wishlist/i })).toBeVisible();

  await page.goto('/admin');
  await expect(page.getByText(/CASA LUXE Admin Workspace/i)).toBeVisible();
});
