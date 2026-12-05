export {};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    ym?: (
      counterId: number,
      method: string,
      ...args: unknown[]
    ) => void;
  }
}
