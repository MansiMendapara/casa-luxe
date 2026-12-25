import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-charcoal/65">
      <Link to="/" className="transition-colors hover:text-charcoal">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-charcoal/40" aria-hidden="true" />
          {item.href ? (
            <Link to={item.href} className="transition-colors hover:text-charcoal">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-charcoal" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
