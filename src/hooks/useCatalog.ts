import { useMemo } from 'react';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/store/useStore';
import type { Product } from '@/types';

export function useCatalog(): Product[] {
  const customProducts = useStore((s) => s.customProducts);
  const productOverrides = useStore((s) => s.productOverrides);
  const deletedProductIds = useStore((s) => s.deletedProductIds);

  return useMemo(() => {
    const base = PRODUCTS.filter((p) => !deletedProductIds.includes(p.id)).map((p) => {
      const override = productOverrides[p.id];
      return override ? { ...p, ...override } : p;
    });
    return [...customProducts, ...base];
  }, [customProducts, productOverrides, deletedProductIds]);
}

export function useProductBySlug(slug: string | undefined): Product | undefined {
  const catalog = useCatalog();
  return useMemo(() => catalog.find((p) => p.slug === slug), [catalog, slug]);
}
