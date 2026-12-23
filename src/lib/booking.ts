export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// The booking you drag around.
export const MINE = 'Return lamps';

export const jobs = [
  { vehicle: 'Panel van', name: 'Collect sofa', day: 0, len: 1 },
  { vehicle: 'Bakkie', name: 'Fabric run', day: 2, len: 1 },
  { vehicle: 'Truck', name: 'Load kitchen set', day: 1, len: 2 },
];

export const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));

export function isTaken(row: number, day: number) {
  const job = jobs[row];
  return day >= job.day && day < job.day + job.len;
}

/** The closest free day for this vehicle, later days first. */
export function nextFreeDay(row: number, day: number) {
  for (let n = 1; n < days.length; n++) {
    if (day + n < days.length && !isTaken(row, day + n)) return day + n;
    if (day - n >= 0 && !isTaken(row, day - n)) return day - n;
  }
  return day;
}
