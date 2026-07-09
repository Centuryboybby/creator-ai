export function initClientAnalytics() {
  try {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY as string | undefined;

    if (!key) return;

    if (typeof window !== 'undefined' && (window as any).posthog == null) {
      // load PostHog from CDN (optional) - user should install their SDK in prod
      const script = document.createElement('script');
      script.src = `https://unpkg.com/posthog-js/dist/posthog.min.js`;
      script.onload = () => {
        ;(window as any).posthog?.init(key, { api_host: 'https://app.posthog.com' });
      };
      document.head.appendChild(script);
    }
  } catch (e) {
    // ignore
  }
}

export function captureEvent(name: string, props: Record<string, any> = {}) {
  try {
    if (typeof window !== 'undefined' && (window as any).posthog) {
      (window as any).posthog.capture(name, props);
    }
  } catch (e) {
    // noop
  }
}
