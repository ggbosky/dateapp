import { useMemo } from 'react';

const PIECES = ['❤️', '💖', '✨', '💌', '🌸', '💕'];

export default function Confetti({ count = 28 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        char: PIECES[i % PIECES.length],
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.6 + Math.random() * 2,
        size: 14 + Math.random() * 16,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute -top-10 animate-fall"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`, fontSize: p.size }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
