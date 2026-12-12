// Uložení výběru do URL, aby šel odkaz poslat a otevřel se rovnou hotový výběr.

export const emptySelection = {
  mood: '',
  food: [],
  foodNote: '',
  activities: [],
  jokers: [],
  bonus: '',
  date: '',
  time: '',
  message: '',
  photo: '',
};

const list = (value) => (value ? value.split(',').filter(Boolean) : []);

export function selectionToQuery(sel) {
  const params = new URLSearchParams();
  params.set('rande', '1');
  if (sel.mood) params.set('m', sel.mood);
  if (sel.food.length) params.set('f', sel.food.join(','));
  if (sel.foodNote) params.set('fn', sel.foodNote);
  if (sel.activities.length) params.set('a', sel.activities.join(','));
  if (sel.jokers.length) params.set('z', sel.jokers.join(','));
  if (sel.bonus) params.set('b', sel.bonus);
  if (sel.date) params.set('d', sel.date);
  if (sel.time) params.set('t', sel.time);
  if (sel.message) params.set('v', sel.message);
  // Do odkazu dáváme jen předpřipravené fotky – nahrané jsou jen v tomhle prohlížeči.
  if (sel.photo && !sel.photo.startsWith('up-')) params.set('p', sel.photo);
  return params.toString();
}

export function queryToSelection(search) {
  const params = new URLSearchParams(search);
  if (params.get('rande') !== '1') return null;
  return {
    ...emptySelection,
    mood: params.get('m') || '',
    food: list(params.get('f')),
    foodNote: params.get('fn') || '',
    activities: list(params.get('a')),
    jokers: list(params.get('z')),
    bonus: params.get('b') || '',
    date: params.get('d') || '',
    time: params.get('t') || '',
    message: params.get('v') || '',
    photo: params.get('p') || '',
  };
}

export function buildShareUrl(sel) {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}?${selectionToQuery(sel)}`;
}
