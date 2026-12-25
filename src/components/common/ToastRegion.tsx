import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function ToastRegion() {
  const toastMessage = useStore((s) => s.toastMessage);
  const clearToast = useStore((s) => s.clearToast);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => clearToast(), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="pointer-events-auto flex items-center gap-3 border border-sand bg-charcoal px-4 py-3 text-xs text-ivory shadow-luxury"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
            <span className="flex-1 leading-snug">{toastMessage}</span>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="text-ivory/60 transition-colors hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
