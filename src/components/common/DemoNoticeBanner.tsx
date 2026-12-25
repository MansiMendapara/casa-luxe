import { Info } from 'lucide-react';
import { cn } from '@/lib/cn';

interface DemoNoticeBannerProps {
  title?: string;
  message: string;
  className?: string;
}

export function DemoNoticeBanner({
  title = 'Portfolio Demonstration Mode',
  message,
  className,
}: DemoNoticeBannerProps) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 border border-sand bg-white/80 px-4 py-3 text-xs leading-relaxed text-charcoal/85',
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
      <div>
        <span className="font-medium uppercase tracking-[0.14em] text-charcoal">{title}: </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
