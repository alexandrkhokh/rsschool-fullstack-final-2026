import type { Product } from '../types/product.ts';
import type { Ranges } from '../types/ranges.ts';

const API = import.meta.env.VITE_API_URL ?? '/wp-json';

const MEDIA_URL = /^https?:\/\/130\.49\.153\.50(?=\/wp-content\/)/;

// У сервера самоподписанный сертификат, и браузер блокирует картинки по прямым адресам.
// Делаем адреса относительными: тогда их загружает прокси (/wp-content) с домена сайта.
async function readJson(res: Response) {
  return JSON.parse(await res.text(), (_key, value) =>
    typeof value === 'string' ? value.replace(MEDIA_URL, '') : value
  );
}

export interface ProductsResult {
  products: Product[];
  total: number;
  totalPages: number;
}

export async function getProducts(
  page = 1,
  perPage = 12,
  filters?: Ranges | null,
  signal?: AbortSignal
): Promise<ProductsResult> {
  const query = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    _embed: 'wp:featuredmedia',
  });

  Object.entries(filters ?? {}).forEach(([key, { min, max }]) => {
    query.set(`${key}_min`, String(min));
    query.set(`${key}_max`, String(max));
  });

  const res = await fetch(`${API}/wp/v2/product?${query}`, { signal });

  if (!res.ok) {
    throw new Error(`Store API error ${res.status}`);
  }

  return {
    products: await readJson(res),
    total: Number(res.headers.get('X-WP-Total') ?? 0),
    totalPages: Number(res.headers.get('X-WP-TotalPages') ?? 0),
  };
}

export async function getProduct(id: number, signal?: AbortSignal): Promise<Product> {
  try {
    const res = await fetch(`${API}/wp/v2/product/${id}?_embed=wp:featuredmedia`, {
      signal,
    });

    if (!res.ok) {
      throw new Error(`Store API error: ${res.status}`);
    }

    const data: Product = await readJson(res);
    return data;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error;
    }

    console.error(`Failed to fetch product with id ${id}:`, error);
    throw error;
  }
}
