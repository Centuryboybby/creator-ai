import { authenticatedJson } from "@/lib/authenticated-fetch";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
const RAZORPAY_SCRIPT_ID = "razorpay-checkout-script";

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
  modal?: { ondismiss?: () => void };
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
  if (typeof window === "undefined") {
    throw new Error("Razorpay checkout can only be used in the browser.");
  }

  if (window.Razorpay) {
    return;
  }

  const existingScript = document.getElementById(RAZORPAY_SCRIPT_ID);

  if (existingScript) {
    await new Promise<void>((resolve, reject) => {
      existingScript.addEventListener(
  "load",
  () => resolve(),
  { once: true }
);
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Failed to load Razorpay checkout script.")),
        { once: true },
      );
    });
    return;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.id = RAZORPAY_SCRIPT_ID;
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay checkout script."));
    document.body.appendChild(script);
  });
}

export async function openRazorpayCheckout(): Promise<void> {
  const { response, data } = await authenticatedJson<{
    orderId?: string;
    amount?: number;
    currency?: string;
    key?: string;
    error?: string;
  }>("/api/razorpay/create-order");

  const { orderId, amount, currency, key, error } = data ?? {};

  if (!response.ok || !orderId || !amount || !key) {
    throw new Error(error ?? "Unable to initialize Razorpay checkout.");
  }

  await loadRazorpayScript();

  if (!window.Razorpay) {
    throw new Error("Razorpay checkout is not available.");
  }

  return new Promise<void>((resolve, reject) => {
    const razorpay = new window.Razorpay!({
      key,
      amount,
      currency: currency ?? "INR",
      name: "CreatorAI",
      description: "CreatorAI Premium — monthly plan",
      order_id: orderId,
      handler: async (checkoutResponse) => {
        try {
          const { response: verify, data: result } = await authenticatedJson<{
            success?: boolean;
            error?: string;
          }>("/api/razorpay/verify-payment", checkoutResponse);

          if (!verify.ok || !result?.success) {
            throw new Error(result?.error ?? "Payment verification failed.");
          }

          resolve();
        } catch (error) {
          reject(error);
        }
      },
      modal: {
        ondismiss: () => reject(new Error("Payment was cancelled.")),
      },
    });

    razorpay.open();
  });
}
