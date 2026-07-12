import { supabase } from "@/lib/supabase";



const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
const RAZORPAY_SCRIPT_ID = 'razorpay-checkout-script';

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayConstructor {
  new (options: RazorpayOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

async function loadRazorpayScript(): Promise<void> {
  if (typeof window === 'undefined') {
    throw new Error('Razorpay checkout can only be used in the browser.');
  }

  if (window.Razorpay) {
    return;
  }

  const existingScript = document.getElementById(RAZORPAY_SCRIPT_ID);

  if (existingScript) {
    await new Promise<void>((resolve, reject) => {
      existingScript.addEventListener('load', () => resolve(), { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Failed to load Razorpay checkout script.')), {
        once: true,
      });

      if (window.Razorpay) {
        resolve();
      }
    });

    return;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.id = RAZORPAY_SCRIPT_ID;
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout script.'));

    document.body.appendChild(script);
  });
}

export async function openRazorpayCheckout(amount: number): Promise<void> {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('A valid positive amount is required.');
  }

  const response = await fetch('/api/razorpay/create-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ amount }),
  });

  const data = (await response.json()) as {
    orderId?: string;
    amount?: number;
    currency?: string;
    key?: string;
    error?: string;
  };

  const { orderId, amount: orderAmount, currency, key, error } = data;

  if (!response.ok || !orderId || !key) {
    throw new Error(error ?? 'Unable to initialize Razorpay checkout.');
  }

  await loadRazorpayScript();

  if (!window.Razorpay) {
    throw new Error('Razorpay checkout is not available.');
  }

  const Razorpay = window.Razorpay;

  return new Promise<void>((resolve, reject) => {
    const razorpay = new Razorpay({
      key,
      amount: orderAmount ?? amount,
      currency: currency ?? 'INR',
      name: 'Creator AI',
      description: 'Secure payment',
      order_id: orderId,
      handler: async (response) => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error("User not logged in.");
    }

    const verify = await fetch("/api/razorpay/verify-payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        userId: user.id,
      }),
    });

    const result = await verify.json();

    if (!verify.ok || !result.success) {
      throw new Error(result.error || "Payment verification failed.");
    }

    resolve();
  } catch (err) {
    reject(err);
  }
},
modal: {
  ondismiss: () => reject(new Error("Payment was cancelled.")),
},
});

razorpay.open();
});
}