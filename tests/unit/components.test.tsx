import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppRoutes } from '@/App';
import { useStore } from '@/store/useStore';

beforeEach(() => {
  useStore.setState({
    cart: [],
    cartDrawerOpen: false,
    searchOpen: false,
    quickViewProductId: null,
  });
});

function renderAt(route: string) {
  return render(
    <MotionConfig reducedMotion="always">
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </MotionConfig>,
  );
}

describe('CASA LUXE Storefront Pages', () => {
  it('renders Homepage hero, categories, rooms, and developer credit', async () => {
    renderAt('/');
    expect(
      await screen.findByRole('heading', { name: /Beautiful Spaces\. Timeless Living\./i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Shop by Category/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Shop by Room/i })).toBeInTheDocument();
    expect(screen.getByText(/Mansi Mendapara/i)).toBeInTheDocument();
  });

  it('filters catalog on ShopPage by search input', async () => {
    const user = userEvent.setup();
    renderAt('/shop');
    const searchInput = await screen.findByPlaceholderText(/Keyword or SKU/i, {}, { timeout: 5000 });
    await user.type(searchInput, 'Kyoto Japandi Bed');
    expect(await screen.findByText('Kyoto Japandi Bed')).toBeInTheDocument();
  });

  it('renders Product Details page and allows Add to Bag', async () => {
    const user = userEvent.setup();
    renderAt('/product/aurelia-linen-sofa');
    expect(
      await screen.findByRole('heading', { name: 'Aurelia Linen Sofa' }, { timeout: 5000 }),
    ).toBeInTheDocument();
    const addBtns = screen.getAllByRole('button', { name: /Add to Bag/i });
    await user.click(addBtns[0]);
    expect(
      await screen.findByText(/Updated Aurelia Linen Sofa|Added Aurelia Linen Sofa/i),
    ).toBeInTheDocument();
  });

  it('completes the Style Finder rule-based quiz', async () => {
    const user = userEvent.setup();
    renderAt('/style-finder');
    for (let i = 0; i < 5; i++) {
      await user.click(
        await screen.findByRole('button', { name: /Next Step/i }, { timeout: 5000 }),
      );
    }
    await user.click(screen.getByRole('button', { name: /Reveal Recommendations/i }));
    expect(await screen.findByText(/Recommended Furniture/i)).toBeInTheDocument();
  });

  it('renders Admin Demonstration Dashboard', async () => {
    renderAt('/admin');
    expect(
      await screen.findByText(/CASA LUXE Admin Workspace/i, {}, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Demo Order Revenue/i)).toBeInTheDocument();
  });
});
