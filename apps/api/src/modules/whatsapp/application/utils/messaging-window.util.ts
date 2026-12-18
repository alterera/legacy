/**
 * WhatsApp lets a business send free-form messages only within 24 hours of the
 * customer's last inbound message. Outside that window only approved templates
 * can be sent.
 */
export const CUSTOMER_SERVICE_WINDOW_MS = 24 * 60 * 60 * 1000;

export interface MessagingWindow {
  isOpen: boolean;
  lastInboundAt: Date | null;
  expiresAt: Date | null;
}

export function getMessagingWindow(
  lastInboundAt: Date | null | undefined,
  now: Date = new Date(),
): MessagingWindow {
  if (!lastInboundAt) {
    return { isOpen: false, lastInboundAt: null, expiresAt: null };
  }

  const expiresAt = new Date(
    lastInboundAt.getTime() + CUSTOMER_SERVICE_WINDOW_MS,
  );
  return { isOpen: expiresAt > now, lastInboundAt, expiresAt };
}
