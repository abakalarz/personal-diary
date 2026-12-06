export function formatDate(date) {
  // z '2026-12-06' robimy tablicę: ['2026', '12', '06']
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}
