// Fixed slots for the Agent Analytics promo among visible Pages.
// step is 9 on desktop and 6 on a single column. Lists under min get none.
// A list that is shorter than one full step still gets one promo at the end.
export function promoSlots(count, step, min = 6) {
  const n = count | 0;
  if (n < min) return [];
  if (n < step) return [n];
  const spots = [];
  for (let i = step; i <= n; i += step) spots.push(i);
  return spots;
}
