import { ChevronLeft, ChevronRight } from 'lucide-react';
import { randeConfig } from '../config/randeConfig.js';

export default function NavButtons({ onBack, onNext, nextDisabled, nextLabel, hint }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-8 bg-gradient-to-t from-cream via-cream/95 to-transparent px-4 pb-5 pt-6 sm:static sm:mx-0 sm:bg-none sm:px-0 sm:pb-0">
      {hint && nextDisabled && <p className="mb-3 text-center text-sm font-semibold text-wine-500/80">{hint}</p>}
      <div className="flex gap-3">
        {onBack && (
          <button type="button" onClick={onBack} className="btn-ghost" aria-label={randeConfig.ui.back}>
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">{randeConfig.ui.back}</span>
          </button>
        )}
        <button type="button" onClick={onNext} disabled={nextDisabled} className="btn-primary flex-1">
          {nextLabel || randeConfig.ui.next}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
