let sentryInitialized = false;

export function initSentry() {
  if (sentryInitialized) return;

  const dsn = process.env.SENTRY_DSN;

  if (!dsn) return;

  try {
    // Lazy require so missing dependency doesn't crash local dev
    // Install `@sentry/node` in production for full functionality.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const Sentry = require("@sentry/node");

    Sentry.init({ dsn, tracesSampleRate: 0.1 });

    sentryInitialized = true;
  } catch (err) {
    // If Sentry isn't installed, fail gracefully.
    // eslint-disable-next-line no-console
    console.warn(
  "Sentry not initialized:",
  err instanceof Error ? err.message : String(err)
);
  }
}

export function captureException(err: any) {
  try {
    if (sentryInitialized) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const Sentry = require("@sentry/node");
      Sentry.captureException(err);
    }
  } catch (e) {
    // noop
  }
}
