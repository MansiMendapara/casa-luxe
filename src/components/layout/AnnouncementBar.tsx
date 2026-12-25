import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const announcementText = useStore((s) => s.announcementText);

  if (dismissed || !announcementText) return null;

  return (
    <div className="relative bg-charcoal px-10 py-2 text-center text-[11px] tracking-[0.14em] text-ivory/95">
      <p className="mx-auto max-w-4xl truncate">{announcementText}</p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ivory/65 transition-colors hover:text-ivory"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
