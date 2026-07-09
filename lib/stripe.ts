export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const Stripe = require('stripe');
    return new Stripe(key, { apiVersion: '2022-11-15' });
  } catch (e) {
    return null;
  }
}

export async function createCheckoutSession(params: any) {
  const stripe = getStripe();
  if (!stripe) throw new Error('Stripe not configured');

  return stripe.checkout.sessions.create(params);
}
