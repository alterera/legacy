/** Calendar day (YYYY-MM-DD) of `date` as seen in `timeZone`. */
export function dayKey(date: Date, timeZone: string): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** The last `days` calendar days in `timeZone`, oldest first, ending today. */
export function lastDayKeys(
  days: number,
  timeZone: string,
  now: Date = new Date(),
): string[] {
  const [year, month, day] = dayKey(now, timeZone).split('-').map(Number);
  // Do the arithmetic on calendar dates in UTC so DST changes can't skip a day.
  const today = Date.UTC(year, month - 1, day);
  const keys: string[] = [];
  for (let offset = days - 1; offset >= 0; offset--) {
    keys.push(
      new Date(today - offset * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    );
  }
  return keys;
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}
