import { useMemo, useRef, useState } from 'react';
import { Gift, RotateCcw } from 'lucide-react';
import { randeConfig } from '../config/randeConfig.js';
import Confetti from './Confetti.jsx';

const SPIN_MS = 4800;

export default function WheelGame({ bonus, onWin }) {
  const g = randeConfig.game;
  const rewards = g.rewards;
  const seg = 360 / rewards.length;

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [respinUsed, setRespinUsed] = useState(!!bonus);
  const [celebrate, setCelebrate] = useState(0);
  const timer = useRef(null);

  const won = rewards.find((r) => r.id === bonus);

  const gradient = useMemo(() => {
    const stops = rewards.map((_, i) => {
      const color = g.colors[i % g.colors.length];
      return `${color} ${i * seg}deg ${(i + 1) * seg}deg`;
    });
    return `conic-gradient(${stops.join(', ')})`;
  }, [rewards, g.colors, seg]);

  const spin = (isRespin = false) => {
    if (spinning) return;
    if (isRespin) setRespinUsed(true);
    const index = Math.floor(Math.random() * rewards.length);
    const center = index * seg + seg / 2;
    const jitter = (Math.random() - 0.5) * seg * 0.6;
    const current = ((rotation % 360) + 360) % 360;
    const target = (((360 - center - jitter - current) % 360) + 360) % 360;
    setRotation(rotation + 360 * 6 + target);
    setSpinning(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSpinning(false);
      onWin(rewards[index].id);
      setCelebrate((c) => c + 1);
    }, SPIN_MS);
  };

  return (
    <div className="flex flex-col items-center">
      {celebrate > 0 && !spinning && <Confetti key={celebrate} />}

      <div className="relative my-4 h-[300px] w-[300px]">
        {/* ukazatel */}
        <div className="absolute -top-3 left-1/2 z-20 -translate-x-1/2">
          <div className="h-0 w-0 border-x-[16px] border-t-[28px] border-x-transparent border-t-wine-600 drop-shadow-md" />
        </div>

        <div className="absolute inset-0 rounded-full bg-white p-2 shadow-polaroid">
          <div
            className="relative h-full w-full rounded-full border-4 border-white"
            style={{
              background: gradient,
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.8, 0.12, 1)` : 'none',
            }}
          >
            {rewards.map((r, i) => (
              <div
                key={r.id}
                className="absolute left-1/2 top-1/2 flex w-20 flex-col items-center text-center"
                style={{ transform: `translate(-50%, -50%) rotate(${i * seg + seg / 2}deg) translateY(-96px)` }}
              >
                <span className="text-2xl leading-none">{r.emoji}</span>
                <span className="mt-0.5 text-[10px] font-extrabold uppercase leading-tight tracking-wide text-wine-700">{r.short}</span>
              </div>
            ))}
          </div>
        </div>

        {/* střed kola */}
        <button
          type="button"
          onClick={() => !won && spin(false)}
          disabled={spinning || !!won}
          className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-wine-500 to-wine-700 text-2xl text-white shadow-soft ring-4 ring-white transition active:scale-90"
          aria-label="Zatočit"
        >
          ❤️
        </button>
      </div>

      {!won && (
        <button type="button" onClick={() => spin(false)} disabled={spinning} className="btn-primary mt-2 w-full max-w-xs">
          {spinning ? g.spinningText : g.spinButton}
        </button>
      )}

      {won && !spinning && (
        <div key={won.id} className="card mt-2 w-full animate-pop text-center">
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blush-200 to-peach-200 text-3xl">
            {won.emoji}
          </div>
          <p className="flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-wine-500">
            <Gift size={14} /> {g.winTitle}
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-wine-700">{won.text}</p>
          <p className="mt-2 text-sm text-wine-600/75">{g.winNote}</p>
          {!respinUsed && (
            <div className="mt-4 border-t border-blush-100 pt-4">
              <p className="mb-2 text-xs text-wine-600/70">{g.respinNote}</p>
              <button type="button" onClick={() => spin(true)} className="btn-ghost text-sm">
                <RotateCcw size={16} /> {g.respinButton}
              </button>
            </div>
          )}
        </div>
      )}

      {spinning && won && <p className="mt-3 text-sm font-bold text-wine-500 animate-pulse">{g.spinningText}</p>}
    </div>
  );
}
