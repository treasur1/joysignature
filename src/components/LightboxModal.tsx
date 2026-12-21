import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {PortfolioItem} from '../data/studio';
import {OptimizedImage} from './OptimizedImage';

interface LightboxModalProps {
  items: PortfolioItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onBookLook: (item: PortfolioItem) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
  onBookLook,
}: LightboxModalProps) {
  const item = items[currentIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!item) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} portfolio preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141112]/90 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e8e0e3] px-4 py-3 sm:px-6">
          <p className="tabular-nums text-xs font-medium text-[#5a5255]">
            <span>{item.category}</span>
            <span aria-hidden="true" className="mx-2 text-[#b9abb0]">
              ·
            </span>
            <span>
              {currentIndex + 1} / {items.length}
            </span>
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1c191a] transition-colors duration-150 hover:bg-[#f4eff1]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#f4eff1]">
          <div className="aspect-[4/3] max-h-[60vh] w-full overflow-hidden">
            <OptimizedImage
              webpSrc={item.webpSrc}
              jpgSrc={item.jpgSrc}
              alt={item.alt}
              fallbackLabel={item.title}
              eager
              className="h-full w-full object-contain bg-[#f4eff1]"
            />
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1c191a] shadow-sm transition-colors duration-150 hover:bg-white sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1c191a] shadow-sm transition-colors duration-150 hover:bg-white sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-[#e8e0e3] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-semibold leading-tight text-[#1c191a]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#5a5255]">
              {item.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookLook(item)}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#bf3667] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#a02a54]"
          >
            Book This Look
          </button>
        </div>
      </div>
    </div>
  );
}
