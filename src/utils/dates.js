export function formatDate(date) {
  // z '2026-12-06' robimy tablicę: ['2026', '12', '06']
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function toDate(date) {
  let [year, month, day] = date.split("-");
  month--;
  return new Date(Number(year), Number(month), Number(day));
}

export function fromDate(date) {
  let [year, month, day] = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  year = String(year);
  month = String(month).padStart(2, "0");
  day = String(day).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
