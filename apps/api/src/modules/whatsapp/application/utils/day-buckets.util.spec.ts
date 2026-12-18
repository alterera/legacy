import { describe, expect, it } from 'vitest';
import { dayKey, isValidTimeZone, lastDayKeys } from './day-buckets.util.js';

describe('day buckets', () => {
  it('keys a date by its local calendar day', () => {
    // 20:00 UTC is already the next day in India (UTC+5:30).
    const date = new Date('2026-12-17T20:00:00Z');
    expect(dayKey(date, 'UTC')).toBe('2026-12-17');
    expect(dayKey(date, 'Asia/Kolkata')).toBe('2026-12-18');
  });

  it('lists the last N days oldest first, ending today', () => {
    const now = new Date('2026-12-17T20:00:00Z');
    expect(lastDayKeys(3, 'Asia/Kolkata', now)).toEqual([
      '2026-12-16',
      '2026-12-17',
      '2026-12-18',
    ]);
  });

  it('crosses month and DST boundaries without skipping a day', () => {
    // US DST ended on 2026-11-01.
    const now = new Date('2026-11-02T15:00:00Z');
    expect(lastDayKeys(3, 'America/New_York', now)).toEqual([
      '2026-10-31',
      '2026-11-01',
      '2026-11-02',
    ]);
  });

  it('validates time zone names', () => {
    expect(isValidTimeZone('Asia/Kolkata')).toBe(true);
    expect(isValidTimeZone('Mars/Olympus')).toBe(false);
  });
});
