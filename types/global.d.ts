interface Fbq {
  (command: "init", pixelId: string): void;
  (
    command: "track",
    eventName: string,
    eventData?: Record<string, unknown>
  ): void;
}

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export {};
