export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, '').trim();
}

export function getEffectivePrice(price: number, discountedPrice?: number): number {
  if (typeof discountedPrice === 'number' && discountedPrice > 0 && discountedPrice < price) {
    return discountedPrice;
  }
  return price;
}

export function getDiscountPercent(price: number, discountedPrice?: number): number {
  if (!discountedPrice || discountedPrice >= price) return 0;
  return Math.round(((price - discountedPrice) / price) * 100);
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
