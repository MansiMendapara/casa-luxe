import { Link } from 'react-router-dom';
import { Eye, GitCompareArrows, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { useStore } from '@/store/useStore';
import { SmartImage } from '@/components/common/SmartImage';
import { formatINR, getDiscountPercent, getEffectivePrice } from '@/utils/format';
import { cn } from '@/lib/cn';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const wishlist = useStore((s) => s.wishlist);
  const compareIds = useStore((s) => s.compareIds);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const addToCart = useStore((s) => s.addToCart);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const defaultVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const effectivePrice = getEffectivePrice(product.price, product.discountedPrice);
  const discountPct = getDiscountPercent(product.price, product.discountedPrice);
  const outOfStock = product.stock <= 0 || !defaultVariant || defaultVariant.stock <= 0;

  const handleQuickAdd = () => {
    if (!defaultVariant || outOfStock) return;
    addToCart({
      key: `${product.id}::${defaultVariant.id}`,
      productId: product.id,
      variantId: defaultVariant.id,
      sku: defaultVariant.sku,
      name: product.name,
      slug: product.slug,
      image: defaultVariant.image || product.images[0],
      colorName: defaultVariant.colorName,
      fabric: defaultVariant.fabric,
      woodFinish: defaultVariant.woodFinish,
      size: defaultVariant.size,
      unitPrice: getEffectivePrice(defaultVariant.price, defaultVariant.discountedPrice),
      quantity: 1,
      maxStock: defaultVariant.stock,
    });
  };

  return (
    <article className="group flex flex-col border border-sand/50 bg-white transition-shadow duration-300 hover:shadow-subtle">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            className="group-hover:scale-[1.04]"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="bg-walnut px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ivory">
              Save {discountPct}%
            </span>
          )}
          {outOfStock && (
            <span className="bg-charcoal/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ivory">
              Out of Stock
            </span>
          )}
        </div>

        {/* Floating Action Controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors',
              isWishlisted ? 'text-walnut' : 'text-charcoal/70 hover:text-charcoal',
            )}
          >
            <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-charcoal/70 shadow-sm backdrop-blur-sm transition-colors hover:text-charcoal"
          >
            <Eye className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={isCompared ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors',
              isCompared ? 'bg-olive text-ivory' : 'text-charcoal/70 hover:text-charcoal',
            )}
          >
            <GitCompareArrows className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
            <span>{product.subcategory}</span>
            <span>{product.interiorStyle}</span>
          </div>

          <h3 className="mt-1.5 font-serif text-base font-medium leading-snug text-charcoal">
            <Link to={`/product/${product.slug}`} className="transition-colors hover:text-olive">
              {product.name}
            </Link>
          </h3>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-sm font-medium text-charcoal">{formatINR(effectivePrice)}</span>
            {discountPct > 0 && (
              <span className="text-xs text-charcoal/45 line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>

          {/* Swatches */}
          {product.colors.length > 0 && (
            <div className="mt-3 flex items-center gap-1.5" aria-label="Available colors">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-charcoal/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={outOfStock}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-charcoal/25 bg-ivory/60 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          {outOfStock ? 'Unavailable' : 'Add to Bag'}
        </button>
      </div>
    </article>
  );
}
