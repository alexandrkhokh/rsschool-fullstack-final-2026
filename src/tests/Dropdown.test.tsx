import { describe, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { mockProductFull } from './mockData.ts';
import { CatalogPage } from '../pages/CatalogPage.tsx';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../api/getProducts.ts', () => ({
  getProducts: vi.fn(async (_page: number, perPage: number) => ({
    products: new Array(perPage).fill(null).map((_, id) => ({
      ...mockProductFull,
      id,
    })),
    total: 36,
    totalPages: 36 / perPage,
  })),
}));
vi.mock('../api/getRanges.ts', () => ({
  getRanges: vi.fn(async () => ({
    pump_flow: { min: 0, max: 300 },
    pump_head: { min: 0, max: 1000 },
    pump_power: { min: 1, max: 100 },
  })),
}));

describe('Dropdown', () => {
  it('Проверка количества выбранных карточек', async () => {
    const { container } = render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>
    );
    const getCards = () => container.querySelectorAll('.ep-product-card');
    await waitFor(() => expect(getCards()).toHaveLength(12));

    fireEvent.change(screen.getByRole('combobox'), { target: { value: '24' } });

    await waitFor(() => expect(getCards()).toHaveLength(24));
    expect(getCards()).toHaveLength(24);
  });
});
