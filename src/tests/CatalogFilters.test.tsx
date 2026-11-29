import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CatalogPage } from '../pages/CatalogPage';
import { getProducts } from '../api/getProducts.ts';

vi.mock('../api/getProducts.ts', () => ({
  getProducts: vi.fn(async () => ({ products: [], total: 36, totalPages: 3 })),
}));

vi.mock('../api/getRanges.ts', () => ({
  getRanges: vi.fn(async () => ({
    pump_head: { min: 0, max: 259 },
    pump_flow: { min: 0, max: 1400 },
    pump_power: { min: 0.25, max: 110 },
  })),
}));

// Продвигает поддельное время и даёт React применить обновления
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

const moveHead = (value: string) =>
  fireEvent.change(screen.getByLabelText('Напор: от'), { target: { value } });

const lastRequest = () => {
  const [page, , filters] = vi.mocked(getProducts).mock.lastCall ?? [];
  return { page, filters };
};

describe('Фильтры каталога', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    render(<CatalogPage />, { wrapper: MemoryRouter });
    await wait(0); // дожидаемся ответов моков
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('отправляет один запрос после паузы в движении ползунка', async () => {
    vi.mocked(getProducts).mockClear();

    moveHead('50');
    await wait(200);
    moveHead('100');
    await wait(399);
    expect(getProducts).not.toHaveBeenCalled();

    await wait(1);
    expect(getProducts).toHaveBeenCalledTimes(1);
    expect(lastRequest().filters?.pump_head).toEqual({ min: 100, max: 259 });
  });

  it('после изменения фильтра открывает первую страницу', async () => {
    fireEvent.click(screen.getByText('→'));
    await wait(0);
    expect(lastRequest().page).toBe(2);

    moveHead('100');
    await wait(400);
    expect(lastRequest().page).toBe(1);
  });
});
