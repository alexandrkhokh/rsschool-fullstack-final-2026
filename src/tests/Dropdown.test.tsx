import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CatalogPage } from '../pages/CatalogPage';
import { mockProductFull } from './mockData';

vi.mock('../api/getProducts.ts', () => ({
  getProducts: vi.fn(async (_page: number, perPage: number) => ({
    products: Array.from({ length: perPage }, (_, id) => ({ ...mockProductFull, id })),
    total: 36,
    totalPages: Math.ceil(36 / perPage),
  })),
}));

vi.mock('../api/getRanges.ts', () => ({
  getRanges: vi.fn(async () => null),
}));

describe('Dropdown', () => {
  it('показывает столько карточек, сколько выбрано в perPage', async () => {
    const { container } = render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>
    );
    const getCards = () => container.querySelectorAll('.ep-product-card');

    await waitFor(() => expect(getCards()).toHaveLength(12));

    fireEvent.change(screen.getByRole('combobox'), { target: { value: '24' } });

    await waitFor(() => expect(getCards()).toHaveLength(24));
    expect(screen.getByRole('combobox')).toHaveValue('24');
  });
});
