import { Heart } from 'lucide-react';
import { randeConfig } from '../config/randeConfig.js';

export default function ProgressBar({ current, labels }) {
  const total = labels.length;
  const percent = ((current + 1) / total) * 100;
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-wine-500/70">
        <span>
          {randeConfig.ui.stepOf} {current + 1} / {total}
        </span>
        <span>{labels[current]}</span>
      </div>
      <div className="relative h-3 rounded-full bg-white/80 shadow-inner">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blush-300 via-blush-400 to-wine-500 transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
        <Heart
          size={20}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 fill-wine-500 text-wine-500 drop-shadow transition-all duration-500 ease-out"
          style={{ left: `${percent}%` }}
        />
      </div>
    </div>
  );
}
