import { describe, expect, it } from 'vitest';
import { getMessagingWindow } from './messaging-window.util.js';

describe('getMessagingWindow', () => {
  const now = new Date('2026-12-18T12:00:00Z');

  it('is closed when the customer has never written', () => {
    expect(getMessagingWindow(null, now)).toEqual({
      isOpen: false,
      lastInboundAt: null,
      expiresAt: null,
    });
  });

  it('is open within 24 hours of the last inbound message', () => {
    const last = new Date('2026-12-17T12:00:01Z');
    const window = getMessagingWindow(last, now);
    expect(window.isOpen).toBe(true);
    expect(window.expiresAt?.toISOString()).toBe('2026-12-18T12:00:01.000Z');
  });

  it('is closed exactly 24 hours later', () => {
    const last = new Date('2026-12-17T12:00:00Z');
    expect(getMessagingWindow(last, now).isOpen).toBe(false);
  });
});
