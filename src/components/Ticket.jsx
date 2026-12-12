import { useMemo, useState } from 'react';
import { CalendarHeart, Check, Copy, Images, Pencil, RotateCcw, Sparkles } from 'lucide-react';
import Polaroid from './Polaroid.jsx';
import Confetti from './Confetti.jsx';
import { randeConfig as c } from '../config/randeConfig.js';
import { describeSelection, buildSummaryText } from '../lib/summary.js';
import { buildShareUrl } from '../lib/urlState.js';

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // zkusíme záložní cestu
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function Row({ icon, label, children }) {
  return (
    <div className="flex gap-3 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blush-50 text-lg">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-extrabold uppercase tracking-widest text-wine-500/60">{label}</p>
        <div className="mt-0.5 font-semibold leading-snug text-wine-700">{children}</div>
      </div>
    </div>
  );
}

export default function Ticket({ selection, photo, sharedView, onEdit, onRestart, onOpenArchive }) {
  const [copyState, setCopyState] = useState('idle');
  const d = describeSelection(selection);
  const url = useMemo(() => buildShareUrl(selection), [selection]);
  const summary = useMemo(() => buildSummaryText(selection, url), [selection, url]);
  const ticketNo = useMemo(() => {
    const seed = JSON.stringify(selection).split('').reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
    return String(seed % 1000000).padStart(6, '0');
  }, [selection]);

  const handleCopy = async () => {
    const ok = await copyText(summary);
    setCopyState(ok ? 'copied' : 'failed');
    if (ok) setTimeout(() => setCopyState('idle'), 4000);
  };

  return (
    <div className="animate-fadeUp">
      <Confetti count={24} />

      {sharedView && (
        <p className="mb-4 rounded-2xl bg-white/80 px-4 py-3 text-center text-sm font-bold text-wine-600 shadow-soft">{c.ticket.sharedNote}</p>
      )}

      <article className="relative overflow-hidden rounded-[2rem] bg-white shadow-polaroid">
        {/* hlavička vstupenky */}
        <header className="relative bg-gradient-to-br from-wine-600 via-wine-500 to-blush-400 px-6 pb-8 pt-6 text-white">
          <div className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.18)_50%,transparent_70%)] bg-[length:200%_100%]" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.25em] text-white/80">
                <Sparkles size={13} /> {c.ticket.title}
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold leading-none sm:text-4xl">{c.ticket.couple}</h2>
              <p className="mt-2 text-sm text-white/85">{c.ticket.admitText}</p>
            </div>
            <div className="shrink-0 rounded-xl border border-white/40 px-2 py-1 text-right font-mono text-[10px] leading-tight text-white/90">
              Č. vstupenky
              <br />
              <span className="text-sm font-bold">{ticketNo}</span>
            </div>
          </div>
        </header>

        {/* perforace */}
        <div className="relative -mt-4 flex items-center">
          <span className="-ml-4 h-8 w-8 rounded-full bg-cream" />
          <span className="mx-2 flex-1 border-t-[3px] border-dashed border-blush-100" />
          <span className="-mr-4 h-8 w-8 rounded-full bg-cream" />
        </div>

        <div className="grid gap-4 px-5 pb-6 pt-2 sm:grid-cols-[1fr_190px] sm:px-7">
          <div className="divide-y divide-blush-50">
            <Row icon={<CalendarHeart size={18} className="text-wine-500" />} label="Termín">
              {d.dateText ? <span>{d.dateText.charAt(0).toUpperCase() + d.dateText.slice(1)}</span> : c.ticket.noDate.replace(/^Termín:\s*/, '')}
            </Row>
            {d.mood && (
              <Row icon={d.mood.emoji} label="Atmosféra">
                {d.mood.label}
              </Row>
            )}
            {(d.food.length > 0 || selection.foodNote) && (
              <Row icon="🍽️" label="Jídlo a pití">
                <div className="flex flex-wrap gap-1.5">
                  {d.food.map((f) => (
                    <span key={f.id} className="rounded-full bg-peach-100 px-2.5 py-0.5 text-sm">
                      {f.emoji} {f.label}
                    </span>
                  ))}
                </div>
                {selection.foodNote && <p className="mt-1.5 font-hand text-xl text-wine-600">„{selection.foodNote}“</p>}
              </Row>
            )}
            {d.activities.length > 0 && (
              <Row icon="🎉" label="Program večera">
                <ul className="space-y-0.5">
                  {d.activities.map((a) => (
                    <li key={a.id}>
                      {a.emoji} {a.label}
                    </li>
                  ))}
                </ul>
              </Row>
            )}
            {d.jokers.length > 0 && (
              <Row icon="🃏" label="Verčiny žolíky">
                <div className="flex flex-wrap gap-1.5">
                  {d.jokers.map((j) => (
                    <span key={j.id} className="rounded-full bg-blush-100 px-2.5 py-0.5 text-sm">
                      {j.emoji} {j.label}
                    </span>
                  ))}
                </div>
              </Row>
            )}
            {d.bonus && (
              <Row icon="🎡" label="Vyhraný bonus z kola štěstí">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-peach-200 to-blush-200 px-3 py-1">
                  {d.bonus.emoji} {d.bonus.text}
                </span>
              </Row>
            )}
            {selection.message && (
              <Row icon="💬" label="Vzkaz od Verči">
                <p className="whitespace-pre-line font-hand text-2xl leading-tight text-wine-600">„{selection.message}“</p>
              </Row>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 pt-2">
            <Polaroid photo={photo} rotate={3} compact className="w-44 sm:w-full" />
            {!sharedView && (
              <button type="button" onClick={onOpenArchive} className="flex items-center gap-1 text-xs font-bold text-wine-500 underline-offset-2 hover:underline">
                <Images size={14} /> {c.ui.photoToTicket}
              </button>
            )}
          </div>
        </div>

        <footer className="border-t-2 border-dashed border-blush-100 bg-blush-50/60 px-5 py-3 text-center font-hand text-xl text-wine-600">
          S láskou naplánováno Verčou, zaplatí Kája 😘
        </footer>
      </article>

      <div className="mt-6 space-y-3">
        <button type="button" onClick={handleCopy} className="btn-primary w-full py-4 text-lg">
          {copyState === 'copied' ? <Check size={20} /> : <Copy size={20} />}
          {copyState === 'copied' ? 'Zkopírováno!' : c.ticket.copyButton}
        </button>
        {copyState === 'copied' && (
          <p className="animate-pop rounded-2xl bg-white/85 px-4 py-3 text-center font-bold text-wine-600 shadow-soft" role="status">
            {c.ticket.copiedText}
          </p>
        )}
        {copyState === 'failed' && (
          <div className="animate-pop space-y-2" role="status">
            <p className="text-center text-sm font-bold text-wine-600">{c.ticket.copyFailedText}</p>
            <textarea readOnly value={summary} rows={10} className="input font-mono text-xs" onFocus={(e) => e.target.select()} />
          </div>
        )}
        <div className="flex gap-3">
          <button type="button" onClick={onEdit} className="btn-ghost flex-1">
            <Pencil size={18} /> {c.ticket.editButton}
          </button>
          <button type="button" onClick={onRestart} className="btn-ghost" aria-label={c.ticket.restartButton} title={c.ticket.restartButton}>
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
