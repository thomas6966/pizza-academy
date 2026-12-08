// Central site config + content. Edit here to update branches, contacts and results.
export const TELEGRAM_USER = 'pizza_academy_lc' // TODO: confirm real Telegram handle
export const INSTAGRAM_URL = 'https://instagram.com/pizza_academy_lc'

export const BRANCHES = [
  { id: 'atlant', name: 'Atlant', phone: '+998772494000', phoneLabel: '+998 77 249 40 00', photo: '/images/branches/atlant.jpg', tg: TELEGRAM_USER, accent: '#3B82F6' },
  { id: 'oktabr', name: 'Oktabr', phone: '+998773644000', phoneLabel: '+998 77 364 40 00', photo: '/images/branches/oktabr.jpg', tg: TELEGRAM_USER, accent: '#F59E0B' },
  { id: 'karvon', name: 'Karvon', phone: '+998771434000', phoneLabel: '+998 77 143 40 00', photo: '/images/branches/karvon.jpg', tg: TELEGRAM_USER, accent: '#10B981' },
] as const
// TODO: replace with exact addresses / Google Maps place links
export const mapLink = (name: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Pizza Academy ' + name + ' Chirchik')}`

export type ResultKind = 'ielts' | 'cefr' | 'story'
export interface ResultItem { id: number; kind: ResultKind; score: string; name: string; photo: string; color: 'blue' | 'amber' | 'mint'; quote?: Record<'uz' | 'en' | 'ru', string> }
// PLACEHOLDER DATA — replace with verified results and real (consented) photos.
export const RESULTS: ResultItem[] = [
  { id: 1, kind: 'ielts', score: '8.0', name: 'Student A.', photo: '/images/results/result-1.jpg', color: 'blue' },
  { id: 2, kind: 'ielts', score: '7.5', name: 'Student B.', photo: '/images/results/result-2.jpg', color: 'amber' },
  { id: 3, kind: 'cefr', score: 'C1', name: 'Student C.', photo: '/images/results/result-3.jpg', color: 'mint' },
  { id: 4, kind: 'ielts', score: '7.0', name: 'Student D.', photo: '/images/results/result-4.jpg', color: 'blue' },
  { id: 5, kind: 'cefr', score: 'B2', name: 'Student E.', photo: '/images/results/result-5.jpg', color: 'amber' },
  { id: 6, kind: 'story', score: '6.5 → 7.5', name: 'Student F.', photo: '/images/results/result-6.jpg', color: 'mint',
    quote: { en: 'Weekly speaking feedback changed how I think in English.', uz: "Haftalik speaking fikri inglizcha fikrlashimni o'zgartirdi.", ru: 'Еженедельный фидбек по speaking изменил мой подход к английскому.' } },
  { id: 7, kind: 'ielts', score: '8.5', name: 'Student G.', photo: '/images/results/result-7.jpg', color: 'blue' },
  { id: 8, kind: 'story', score: 'B1 → B2', name: 'Student H.', photo: '/images/results/result-8.jpg', color: 'amber',
    quote: { en: 'Homework tracking kept me consistent every single week.', uz: "Uy vazifasi nazorati meni har hafta izchil qildi.", ru: 'Контроль домашних заданий помогал мне заниматься регулярно.' } },
]

export const MENTORS = [
  { name: 'Mentor 1', photo: '/images/people/mentor-1.jpg', color: 'blue' as const },
  { name: 'Mentor 2', photo: '/images/people/mentor-2.jpg', color: 'amber' as const },
  { name: 'Mentor 3', photo: '/images/people/mentor-3.jpg', color: 'mint' as const },
  { name: 'Mentor 4', photo: '/images/people/mentor-4.jpg', color: 'blue' as const },
]

export async function submitLead(lead: { name: string; phone: string; branch: string; program: string }) {
  // TODO(launch): POST to your backend / Google Sheet / CRM / Telegram bot here.
  await new Promise((r) => setTimeout(r, 600))
  try {
    const all = JSON.parse(localStorage.getItem('pa-leads') || '[]')
    all.push({ ...lead, at: new Date().toISOString() })
    localStorage.setItem('pa-leads', JSON.stringify(all))
  } catch { /* ignore */ }
}
