import { useEffect, useMemo, useState } from 'react';
import { Camera, Heart, Sparkles } from 'lucide-react';
import { randeConfig as c } from './config/randeConfig.js';
import Polaroid from './components/Polaroid.jsx';
import PhotoArchive from './components/PhotoArchive.jsx';
import OptionCard from './components/OptionCard.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import StepHeader from './components/StepHeader.jsx';
import NavButtons from './components/NavButtons.jsx';
import WheelGame from './components/WheelGame.jsx';
import Ticket from './components/Ticket.jsx';
import { emptySelection, queryToSelection, selectionToQuery } from './lib/urlState.js';
import { clearDraft, fileToCompressedDataUrl, loadDraft, loadUploadedPhotos, saveDraft, saveUploadedPhotos } from './lib/storage.js';

const STEPS = ['mood', 'food', 'activities', 'jokers', 'game', 'message'];
const STEP_LABELS = ['Atmosféra', 'Jídlo', 'Program', 'Žolíky', 'Kolo štěstí', 'Vzkaz'];

function getInitialState() {
  const fromUrl = queryToSelection(window.location.search);
  if (fromUrl) return { selection: fromUrl, screen: 'ticket', shared: true };
  const draft = loadDraft();
  return { selection: { ...emptySelection, ...(draft || {}) }, screen: 'intro', shared: false };
}

export default function App() {
  const [initial] = useState(getInitialState);
  const [selection, setSelection] = useState(initial.selection);
  const [screen, setScreen] = useState(initial.screen); // 'intro' | krok z STEPS | 'ticket'
  const [sharedView, setSharedView] = useState(initial.shared);
  const [uploaded, setUploaded] = useState(loadUploadedPhotos);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const allPhotos = useMemo(() => [...uploaded, ...c.photos], [uploaded]);
  const heroPhoto = allPhotos.find((p) => p.id === c.intro.heroPhotoId) || allPhotos[0];
  const ticketPhoto = allPhotos.find((p) => p.id === selection.photo) || heroPhoto;

  // Rozpracovaný výběr si pamatujeme, ať se nic neztratí po zavření prohlížeče
  useEffect(() => {
    if (!sharedView) saveDraft(selection);
  }, [selection, sharedView]);

  // Na vstupence uložíme výběr do URL
  useEffect(() => {
    const base = window.location.pathname;
    if (screen === 'ticket') {
      window.history.replaceState(null, '', `${base}?${selectionToQuery(selection)}`);
    } else if (window.location.search) {
      window.history.replaceState(null, '', base);
    }
  }, [screen, selection]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const update = (patch) => setSelection((s) => ({ ...s, ...patch }));
  const toggle = (key, id, max) =>
    setSelection((s) => {
      const has = s[key].includes(id);
      if (!has && max && s[key].length >= max) return s;
      return { ...s, [key]: has ? s[key].filter((x) => x !== id) : [...s[key], id] };
    });

  const go = (step) => setScreen(step);
  const stepIndex = STEPS.indexOf(screen);
  const next = () => go(stepIndex < STEPS.length - 1 ? STEPS[stepIndex + 1] : 'ticket');
  const back = () => go(stepIndex > 0 ? STEPS[stepIndex - 1] : 'intro');

  const handleUpload = async (files) => {
    const captions = c.uploadCaptions;
    const fresh = [];
    for (const file of files) {
      try {
        const src = await fileToCompressedDataUrl(file);
        fresh.push({
          id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src,
          caption: captions[Math.floor(Math.random() * captions.length)],
          note: 'Nahráno právě teď',
          uploaded: true,
        });
      } catch {
        // poškozený soubor přeskočíme
      }
    }
    const nextList = [...fresh, ...uploaded];
    if (!saveUploadedPhotos(nextList)) return false;
    setUploaded(nextList);
    if (fresh[0]) update({ photo: fresh[0].id });
    return true;
  };

  const handleDelete = (id) => {
    const nextList = uploaded.filter((p) => p.id !== id);
    saveUploadedPhotos(nextList);
    setUploaded(nextList);
    if (selection.photo === id) update({ photo: '' });
  };

  const restart = () => {
    clearDraft();
    setSelection({ ...emptySelection });
    setSharedView(false);
    go('intro');
  };

  const edit = () => {
    setSharedView(false);
    go(STEPS[0]);
  };

  // ------------------------------------------------------------------
  // Obsah jednotlivých kroků
  // ------------------------------------------------------------------
  const renderStep = () => {
    switch (screen) {
      case 'mood':
        return (
          <>
            <StepHeader title={c.moods.title} subtitle={c.moods.subtitle} />
            <div className="grid gap-3 sm:grid-cols-2">
              {c.moods.options.map((o, i) => (
                <OptionCard key={o.id} index={i} option={o} selected={selection.mood === o.id} onClick={() => update({ mood: o.id })} />
              ))}
            </div>
            <NavButtons onBack={back} onNext={next} nextDisabled={!selection.mood} hint={c.ui.pickOne} />
          </>
        );
      case 'food':
        return (
          <>
            <StepHeader title={c.food.title} subtitle={c.food.subtitle} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {c.food.options.map((o, i) => (
                <OptionCard key={o.id} index={i} compact option={o} selected={selection.food.includes(o.id)} onClick={() => toggle('food', o.id)} />
              ))}
            </div>
            <label className="mt-6 block">
              <span className="mb-2 block font-extrabold text-wine-700">{c.food.noteLabel}</span>
              <textarea
                className="input min-h-[90px] resize-none"
                placeholder={c.food.notePlaceholder}
                value={selection.foodNote}
                maxLength={300}
                onChange={(e) => update({ foodNote: e.target.value })}
              />
            </label>
            <NavButtons
              onBack={back}
              onNext={next}
              nextDisabled={!selection.food.length && !selection.foodNote.trim()}
              hint={c.ui.pickOne}
            />
          </>
        );
      case 'activities':
        return (
          <>
            <StepHeader title={c.activities.title} subtitle={c.activities.subtitle} />
            <div className="grid gap-3 sm:grid-cols-2">
              {c.activities.options.map((o, i) => (
                <OptionCard
                  key={o.id}
                  index={i}
                  option={o}
                  selected={selection.activities.includes(o.id)}
                  onClick={() => toggle('activities', o.id)}
                />
              ))}
            </div>
            <NavButtons onBack={back} onNext={next} nextDisabled={!selection.activities.length} hint={c.ui.pickOne} />
          </>
        );
      case 'jokers': {
        const full = selection.jokers.length >= c.jokers.max;
        return (
          <>
            <StepHeader title={c.jokers.title} subtitle={c.jokers.subtitle} />
            <div className="mb-4 flex items-center justify-center gap-2">
              {Array.from({ length: c.jokers.max }, (_, i) => (
                <span
                  key={i}
                  className={`flex h-12 w-9 items-center justify-center rounded-lg border-2 text-lg transition-all duration-300 ${
                    i < selection.jokers.length
                      ? 'rotate-[-6deg] border-wine-500 bg-gradient-to-br from-blush-200 to-peach-200 shadow-soft'
                      : 'border-dashed border-blush-200 bg-white/60'
                  }`}
                >
                  {i < selection.jokers.length ? '🃏' : ''}
                </span>
              ))}
            </div>
            {full && <p className="mb-4 animate-pop text-center text-sm font-bold text-wine-500">{c.jokers.maxReachedText}</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              {c.jokers.options.map((o, i) => (
                <OptionCard
                  key={o.id}
                  index={i}
                  option={o}
                  selected={selection.jokers.includes(o.id)}
                  disabled={full}
                  onClick={() => toggle('jokers', o.id, c.jokers.max)}
                />
              ))}
            </div>
            <NavButtons onBack={back} onNext={next} nextDisabled={!selection.jokers.length} hint={c.ui.pickOne} nextLabel={c.ui.toGame} />
          </>
        );
      }
      case 'game':
        return (
          <>
            <StepHeader title={c.game.title} subtitle={c.game.subtitle} />
            <WheelGame bonus={selection.bonus} onWin={(id) => update({ bonus: id })} />
            <NavButtons onBack={back} onNext={next} nextDisabled={!selection.bonus} hint="Nejdřív zatoč kolem! 🎡" />
          </>
        );
      case 'message':
        return (
          <>
            <StepHeader title={c.message.title} subtitle={c.message.subtitle} />
            <div className="card space-y-5">
              <label className="block">
                <span className="mb-2 block font-extrabold text-wine-700">{c.message.dateLabel}</span>
                <input type="date" className="input" value={selection.date} onChange={(e) => update({ date: e.target.value })} />
              </label>
              <div>
                <span className="mb-2 block font-extrabold text-wine-700">{c.message.timeLabel}</span>
                <div className="grid grid-cols-2 gap-2">
                  {c.message.timeOptions.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => update({ time: selection.time === t.id ? '' : t.id })}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-sm font-bold transition active:scale-95 ${
                        selection.time === t.id ? 'border-wine-500 bg-blush-100 text-wine-700' : 'border-blush-100 bg-white text-wine-600 hover:border-blush-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <label className="block">
                <span className="mb-2 block font-extrabold text-wine-700">{c.message.messageLabel}</span>
                <textarea
                  className="input min-h-[130px] resize-none"
                  placeholder={c.message.messagePlaceholder}
                  value={selection.message}
                  maxLength={600}
                  onChange={(e) => update({ message: e.target.value })}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                {c.message.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update({ message: selection.message ? `${selection.message} ${s}` : s })}
                    className="rounded-full bg-peach-100 px-3 py-1.5 text-xs font-bold text-wine-600 transition hover:bg-peach-200 active:scale-95"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
            <NavButtons onBack={back} onNext={next} nextLabel={c.ui.toTicket} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-2xl px-4 pb-10 pt-5 sm:pt-10">
      {/* horní lišta */}
      <header className="mb-6 flex items-center justify-between">
        <button type="button" onClick={() => go('intro')} className="flex items-center gap-2 font-display text-lg font-extrabold text-wine-600">
          <Heart size={20} className="fill-blush-400 text-blush-400 animate-float" />
          Naše Rande
        </button>
        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-sm font-bold text-wine-600 shadow-soft transition hover:bg-white active:scale-95"
        >
          <Camera size={16} /> Archiv trapasů
        </button>
      </header>

      {screen === 'intro' && (
        <main className="flex flex-col items-center text-center">
          <span className="mb-4 animate-fadeUp rounded-full bg-white/80 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-wine-500 shadow-soft">
            {c.intro.badge}
          </span>
          <h1 className="animate-fadeUp font-display text-4xl font-extrabold text-wine-700 sm:text-5xl">{c.intro.greeting}</h1>
          <div className="relative my-8 w-64 animate-pop sm:w-72" style={{ animationDelay: '150ms' }}>
            <span className="absolute -left-6 -top-4 z-10 text-4xl animate-float">💌</span>
            <span className="absolute -right-5 bottom-16 z-10 text-3xl animate-wiggle">😂</span>
            <Polaroid photo={heroPhoto} rotate={-3} />
          </div>
          <p className="max-w-md animate-fadeUp font-display text-xl font-semibold leading-snug text-wine-700">{c.intro.title}</p>
          <p className="mt-3 max-w-md animate-fadeUp text-wine-600/80">{c.intro.text}</p>
          <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
            <button type="button" onClick={() => go(STEPS[0])} className="btn-primary py-4 text-lg">
              <Sparkles size={20} /> {c.intro.startButton}
            </button>
            <button type="button" onClick={() => setArchiveOpen(true)} className="btn-ghost">
              {c.intro.archiveButton}
            </button>
            {selection.bonus && (
              <button type="button" onClick={() => go('ticket')} className="text-sm font-bold text-wine-500 underline underline-offset-4">
                Zobrazit rozpracovanou vstupenku 🎟️
              </button>
            )}
          </div>
          <p className="mt-10 font-hand text-2xl text-wine-500/80">S láskou (a trochou škodolibosti), Kája ❤️</p>
        </main>
      )}

      {stepIndex >= 0 && (
        <main key={screen}>
          <ProgressBar current={stepIndex} labels={STEP_LABELS} />
          {renderStep()}
        </main>
      )}

      {screen === 'ticket' && (
        <main>
          <Ticket
            selection={selection}
            photo={ticketPhoto}
            sharedView={sharedView}
            onEdit={edit}
            onRestart={restart}
            onOpenArchive={() => setArchiveOpen(true)}
          />
        </main>
      )}

      {archiveOpen && (
        <PhotoArchive
          photos={allPhotos}
          selectedId={ticketPhoto?.id}
          onSelect={(id) => update({ photo: id })}
          onUpload={handleUpload}
          onDelete={handleDelete}
          onClose={() => setArchiveOpen(false)}
        />
      )}
    </div>
  );
}
