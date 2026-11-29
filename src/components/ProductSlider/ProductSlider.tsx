import { type JSX, useEffect, useRef, useState } from 'react';
import { getProducts } from '../../api/getProducts.ts';
import type { Product } from '../../types/product.ts';
import ArchiveProductCard from '../ArchiveProductCard.tsx';
import { Button } from '../ui/Button/Button.tsx';
import { Loader } from '../ui/Loader/Loader.tsx';
import styles from './ProductSlider.module.css';

interface ProductSliderProps {
  title: string;
  limit?: number;
}

export const ProductSlider = ({ title, limit = 12 }: ProductSliderProps): JSX.Element => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    getProducts(1, limit, null, controller.signal)
      .then(({ products }) => {
        setProducts(products);
        setError(null);
        setIsLoading(false);
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        setError(e.message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [limit]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  const renderSlides = () => {
    if (isLoading) return <Loader label="Загрузка товаров" />;
    if (error) return <p>Не удалось загрузить товары: {error}</p>;
    if (products.length === 0) return <p>Товаров пока нет</p>;

    return (
      <ul className={styles.track} ref={trackRef}>
        {products.map((product) => (
          <li key={product.id} className={styles.slide}>
            <ArchiveProductCard product={product} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className={styles.slider}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>

        {products.length > 0 && (
          <div className={styles.arrows}>
            <Button variant="secondary" text="←" aria-label="Назад" onClick={() => scroll(-1)} />
            <Button variant="secondary" text="→" aria-label="Вперёд" onClick={() => scroll(1)} />
          </div>
        )}
      </div>

      {renderSlides()}
    </section>
  );
};
