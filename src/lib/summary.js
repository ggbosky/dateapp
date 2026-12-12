import { randeConfig as c } from '../config/randeConfig.js';

const byId = (options, id) => options.find((o) => o.id === id);
const manyById = (options, ids) => ids.map((id) => byId(options, id)).filter(Boolean);

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('cs-CZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function describeSelection(sel) {
  const mood = byId(c.moods.options, sel.mood);
  const food = manyById(c.food.options, sel.food);
  const activities = manyById(c.activities.options, sel.activities);
  const jokers = manyById(c.jokers.options, sel.jokers);
  const bonus = byId(c.game.rewards, sel.bonus);
  const time = byId(c.message.timeOptions, sel.time);
  const dateText = [formatDate(sel.date), time?.label].filter(Boolean).join(' · ');
  return { mood, food, activities, jokers, bonus, time, dateText };
}

export function buildSummaryText(sel, url) {
  const d = describeSelection(sel);
  const lines = [c.ticket.summaryHeader, ''];
  lines.push(`📅 Termín: ${d.dateText || c.ticket.noDate.replace(/^Termín:\s*/, '')}`);
  if (d.mood) lines.push(`✨ Atmosféra: ${d.mood.emoji} ${d.mood.label}`);
  if (d.food.length || sel.foodNote) {
    const items = d.food.map((f) => `${f.emoji} ${f.label}`).join(', ');
    lines.push(`🍽️ Jídlo a pití: ${items || '—'}`);
    if (sel.foodNote) lines.push(`   ↳ Speciální přání: ${sel.foodNote}`);
  }
  if (d.activities.length) lines.push(`🎉 Program: ${d.activities.map((a) => `${a.emoji} ${a.label}`).join(', ')}`);
  if (d.jokers.length) {
    lines.push('🃏 Verčiny žolíky:');
    d.jokers.forEach((j) => lines.push(`   • ${j.emoji} ${j.label}`));
  }
  if (d.bonus) lines.push(`🎡 Vyhraný bonus z kola štěstí: ${d.bonus.emoji} ${d.bonus.text}`);
  if (sel.message) {
    lines.push('', `💬 Vzkaz od Verči:`, `„${sel.message}“`);
  }
  lines.push('', `${c.ticket.summaryFooter} ${url}`);
  return lines.join('\n');
}
