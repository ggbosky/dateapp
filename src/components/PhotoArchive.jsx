import { useRef, useState } from 'react';
import { Check, ImagePlus, Loader2, Trash2, X } from 'lucide-react';
import Polaroid from './Polaroid.jsx';
import { randeConfig } from '../config/randeConfig.js';

const tilt = (i) => [-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6];

export default function PhotoArchive({ photos, selectedId, onSelect, onUpload, onDelete, onClose }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const t = randeConfig.archive;

  const handleFiles = async (event) => {
    const files = Array.from(event.target.files || []).filter((f) => f.type.startsWith('image/'));
    event.target.value = '';
    if (!files.length) return;
    setBusy(true);
    setError('');
    const ok = await onUpload(files);
    if (!ok) setError('Fotek je moc a prohlížeč už víc nepobere. Zkus nějakou smazat 🙈');
    setBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-wine-800/40 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        className="max-h-[92vh] w-full max-w-2xl animate-fadeUp overflow-y-auto rounded-t-[2rem] bg-cream p-5 pb-8 shadow-2xl sm:rounded-[2rem] sm:p-7"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.title}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-wine-700">{t.title} 📸</h2>
            <p className="mt-1 text-sm text-wine-600/80">{t.subtitle}</p>
          </div>
          <button onClick={onClose} className="rounded-full bg-white p-2 text-wine-600 shadow-soft transition hover:rotate-90" aria-label="Zavřít">
            <X size={20} />
          </button>
        </div>

        <button
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="mb-2 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blush-300 bg-white/70 px-4 py-4 font-bold text-wine-600 transition hover:bg-white active:scale-[0.98] disabled:opacity-60"
        >
          {busy ? <Loader2 className="animate-spin" size={20} /> : <ImagePlus size={20} />}
          {busy ? 'Ukládám trapas…' : t.uploadButton}
        </button>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
        <p className="mb-5 text-center text-xs text-wine-600/60">{t.uploadHint}</p>
        {error && <p className="mb-4 rounded-xl bg-blush-100 px-3 py-2 text-center text-sm font-semibold text-wine-600">{error}</p>}

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
          {photos.map((photo, i) => {
            const chosen = photo.id === selectedId;
            return (
              <div key={photo.id} className="flex flex-col items-center gap-2">
                <Polaroid photo={photo} rotate={tilt(i)} compact className={`w-full ${chosen ? 'ring-4 ring-blush-300' : ''}`} />
                <div className="flex w-full gap-1.5">
                  <button
                    onClick={() => onSelect(photo.id)}
                    className={`flex flex-1 items-center justify-center gap-1 rounded-full px-2 py-1.5 text-xs font-bold transition active:scale-95 ${
                      chosen ? 'bg-wine-600 text-white' : 'bg-white text-wine-600 hover:bg-blush-50'
                    }`}
                  >
                    {chosen && <Check size={14} />}
                    {chosen ? t.chosenForTicket : t.chooseForTicket}
                  </button>
                  {photo.uploaded && (
                    <button
                      onClick={() => onDelete(photo.id)}
                      className="rounded-full bg-white p-1.5 text-wine-500 transition hover:bg-blush-100 active:scale-95"
                      aria-label="Smazat fotku"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
