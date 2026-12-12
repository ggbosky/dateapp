import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { randeConfig } from '../config/randeConfig.js';

export default function Polaroid({ photo, rotate = 0, className = '', compact = false, children }) {
  const [failed, setFailed] = useState(!photo?.src);

  useEffect(() => {
    setFailed(!photo?.src);
  }, [photo?.src]);

  return (
    <figure
      className={`relative bg-white p-3 shadow-polaroid ${compact ? "pb-6" : "pb-10"} transition-transform duration-300 ${compact ? 'rounded-md' : 'rounded-lg'} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* proužek „lepicí pásky“ */}
      {!compact && (
        <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] rounded-sm bg-peach-200/80 shadow-sm" />
      )}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-blush-50">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush-100 via-peach-100 to-blush-200 p-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-wine-500 animate-wiggle">
              <Camera size={22} />
            </div>
            {!compact && (
              <p className="font-hand text-xl leading-tight text-wine-600">{randeConfig.archive.emptyFallbackText}</p>
            )}
          </div>
        ) : (
          <img
            src={photo.src}
            alt="Trapná fotka Verči"
            className="h-full w-full object-cover"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
        {children}
      </div>
    </figure>
  );
}
