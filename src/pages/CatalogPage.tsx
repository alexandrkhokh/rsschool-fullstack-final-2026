import { getProducts } from '../api/getProducts.ts';

import { type JSX, useEffect, useState } from 'react';
import { type Product } from '../types/product';
import ArchiveProductCard from '../components/ArchiveProductCard.tsx';
import Pagination from '../components/Pagination.tsx';
import { getRanges } from '../api/getRanges.ts';
import { InputRange } from '../components/ui/Range/InputRange.tsx';
import type { Ranges, Range } from '../types/ranges.ts';
import Dropdown from '../components/ui/Dropdown/Dropdown.tsx';
import { Loader } from '../components/ui/Loader/Loader.tsx';

export const CatalogPage = (): JSX.Element => {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState<number>(12);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [ranges, setRanges] = useState<Ranges | null>(null);
  const [filters, setFilters] = useState<Ranges | null>(null);
  const [appliedFilters, setAppliedFilters] = useState<Ranges | null>(null);

  useEffect(() => {
    getRanges().then((data) => setRanges(data));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    getProducts(page, perPage, appliedFilters, controller.signal)
      .then(({ products, totalPages }) => {
        setProducts(products);
        setTotalPages(totalPages);
        setError(null);
        setIsLoading(false);
      })
      .catch((e) => {
        if (controller.signal.aborted) {
          return;
        }
        setError(e.message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [page, perPage, appliedFilters]);

  useEffect(() => {
    if (filters === appliedFilters) return;

    const timer = setTimeout(() => {
      setAppliedFilters(filters);
      setPage(1);
      setIsLoading(true);
      setError(null);
    }, 400);

    return () => clearTimeout(timer);
  }, [filters, appliedFilters]);

  const values = filters ?? ranges;

  const handleFilterChange = (key: keyof Ranges) => (range: Range) => {
    if (values) setFilters({ ...values, [key]: range });
  };

  const handleSetPage = (newPage: number) => {
    setIsLoading(true);
    setError(null);
    setPage(newPage);
  };

  const onChangeSelect = (val: number) => {
    setIsLoading(true);
    setPage(1);
    setPerPage(val);
    setError(null);
  };

  const renderProducts = () => {
    if (error) return <p>Не удалось загрузить каталог: {error}</p>;
    if (isLoading) return <Loader size="lg" fullPage label="Загрузка товаров" />;
    if (products.length === 0) return <p>Ничего не найдено</p>;

    return (
      <div className="row">
        {products.map((p) => (
          <ArchiveProductCard key={p.id} product={p} />
        ))}
      </div>
    );
  };

  return (
    <>
      <h1>Каталог товаров</h1>
      <div className="row">
        <div className="col-sm-12 col-md-4 col-lg-3 col-xl-2 mb-3">
          <aside id="sidebar">
            <div className="mb-5">
              Показать{' '}
              <Dropdown value={perPage} onChangeSelect={onChangeSelect} data={[12, 24, 36]} />{' '}
              продуктов на странице
            </div>

            {ranges && values && (
              <>
                <InputRange
                  name="Мощность"
                  unit="кВт"
                  {...ranges.pump_power}
                  step={0.25}
                  value={values.pump_power}
                  onChange={handleFilterChange('pump_power')}
                />
                <InputRange
                  name="Напор"
                  unit="м"
                  {...ranges.pump_head}
                  value={values.pump_head}
                  onChange={handleFilterChange('pump_head')}
                />
                <InputRange
                  name="Расход"
                  unit="м3/ч"
                  {...ranges.pump_flow}
                  value={values.pump_flow}
                  onChange={handleFilterChange('pump_flow')}
                />
              </>
            )}
          </aside>
        </div>
        <div className="col-sm-12 col-md-8 col-lg-9 col-xl-10">
          <div className="products__cards-row">{renderProducts()}</div>
        </div>
      </div>
      <Pagination page={page} totalPages={totalPages} setPage={handleSetPage} />
    </>
  );
};
