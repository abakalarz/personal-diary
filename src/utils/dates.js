const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function formatDate(date) {
  const parts = date.split("-");
  const year = parts[0];
  const month = monthNames[Number(parts[1]) - 1];
  const day = Number(parts[2]);

  return day + " " + month + " " + year;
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
