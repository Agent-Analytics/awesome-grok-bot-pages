// Fixed slots for the Agent Analytics promo among visible Pages.
// One card after every PROMO_STEP Pages, on every viewport.
// Lists shorter than one step get none. Positions are fixed.
export const PROMO_STEP = 15;

export const PROMO_VARIANTS = [
  {
    id: 1,
    utm: 'card-1',
    variant: 'promo-1',
    title: 'Your analytics, as a Page.',
    description: 'Your agent reads Agent Analytics and keeps this Page fresh, so you skip clicking through dashboards.',
  },
  {
    id: 2,
    utm: 'card-2',
    variant: 'promo-2',
    title: 'See which page brings signups.',
    description: 'Ask your agent what changed this week. It answers from Agent Analytics and updates this Page, so you catch a drop before it costs you signups.',
  },
  {
    id: 3,
    utm: 'card-3',
    variant: 'promo-3',
    title: 'No dashboard to build.',
    description: 'Point your agent at Agent Analytics once. It tracks events, builds this Page and keeps it current, so you never open an analytics tool.',
  },
];

export function promoSlots(count, step = PROMO_STEP) {
  const n = count | 0;
  const every = step | 0;
  if (every < 1) return [];
  const spots = [];
  for (let i = every; i <= n; i += every) spots.push(i);
  return spots;
}

// Slot 0 is variant 1, then 2, then 3, then 1 again.
export function promoVariant(index) {
  const n = PROMO_VARIANTS.length;
  const i = index | 0;
  return PROMO_VARIANTS[((i % n) + n) % n];
}
