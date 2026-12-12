import { Check } from 'lucide-react';

export default function OptionCard({ option, selected, onClick, disabled = false, compact = false, index = 0 }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled && !selected}
      aria-pressed={selected}
      style={{ animationDelay: `${index * 50}ms` }}
      className={`group relative flex w-full animate-fadeUp items-center gap-3 rounded-3xl border-2 text-left transition duration-200 active:scale-[0.97] ${
        compact ? 'flex-col justify-center px-2 py-4 text-center' : 'px-4 py-4'
      } ${
        selected
          ? 'border-wine-500 bg-gradient-to-br from-blush-100 to-peach-100 shadow-soft'
          : 'border-white/80 bg-white/75 hover:-translate-y-0.5 hover:border-blush-200 hover:bg-white'
      } ${disabled && !selected ? 'cursor-not-allowed opacity-40' : ''}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-2xl bg-white/90 shadow-sm transition-transform duration-300 group-hover:rotate-6 ${
          compact ? 'h-12 w-12 text-2xl' : 'h-14 w-14 text-3xl'
        } ${selected ? 'scale-110' : ''}`}
      >
        {option.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-extrabold leading-snug text-wine-700 ${compact ? 'text-sm' : 'text-base'}`}>{option.label}</span>
        {option.desc && !compact && <span className="mt-0.5 block text-sm leading-snug text-wine-600/75">{option.desc}</span>}
      </span>
      <span
        className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full transition-all duration-200 ${
          selected ? 'scale-100 bg-wine-600 text-white' : 'scale-0'
        }`}
      >
        <Check size={14} strokeWidth={3} />
      </span>
    </button>
  );
}
