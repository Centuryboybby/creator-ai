import { captureException } from "./sentry";

export function log(...args: any[]) {
  // No-op in production to avoid leaking data to console
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.log(...args);
  }
}

export function warn(...args: any[]) {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.warn(...args);
  }
}

export function error(err: any, ...args: any[]) {
  // Always log errors server-side; skip noisy client logs in production
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.error(err, ...args);
  }
  try {
    captureException(err);
  } catch {}
}
