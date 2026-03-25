// answer: 'plant' | 'animal' | 'both'
// hint: subtle tint matching Stitch specimen chip colors
export const ORGANELLES = [
  { id: 1,  term: 'Chloroplast',     answer: 'plant',  hint: 'rgba(169,234,211,0.35)', size: 'lg' },
  { id: 2,  term: 'Cell Wall',       answer: 'plant',  hint: 'rgba(169,234,211,0.28)', size: 'md' },
  { id: 3,  term: 'Mitochondria',    answer: 'both',   hint: 'rgba(222,200,255,0.30)', size: 'xl' },
  { id: 4,  term: 'Nucleus',         answer: 'both',   hint: 'rgba(222,200,255,0.35)', size: 'lg' },
  { id: 5,  term: 'Ribosome',        answer: 'both',   hint: 'rgba(222,200,255,0.28)', size: 'sm' },
  { id: 6,  term: 'Centrioles',      answer: 'animal', hint: 'rgba(254,206,209,0.35)', size: 'md' },
  { id: 7,  term: 'Large Vacuole',   answer: 'plant',  hint: 'rgba(169,234,211,0.40)', size: 'xl' },
  { id: 8,  term: 'Cytoplasm',       answer: 'both',   hint: 'rgba(222,200,255,0.25)', size: 'lg' },
  { id: 9,  term: 'Golgi Apparatus', answer: 'both',   hint: 'rgba(222,200,255,0.32)', size: 'lg' },
  { id: 10, term: 'Lysosome',        answer: 'animal', hint: 'rgba(254,206,209,0.38)', size: 'sm' },
]

export const SIZES = { sm: 100, md: 118, lg: 138, xl: 158 }

export const DROP_ZONES = [
  {
    id: 'plant',
    label: 'Plant Cell',
    emoji: null,
    chipColor: 'var(--primary-container)',  // mint
    chipText: '#155847',
  },
  {
    id: 'both',
    label: 'Both',
    emoji: null,
    chipColor: 'var(--tertiary-container)', // lavender
    chipText: '#3c2c58',
  },
  {
    id: 'animal',
    label: 'Animal Cell',
    emoji: null,
    chipColor: 'var(--secondary-container)', // peach
    chipText: '#513134',
  },
]

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
