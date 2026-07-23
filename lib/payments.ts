import crypto from "crypto";

import Razorpay from "razorpay";

import { getSupabaseAdmin } from "@/lib/server-auth";

export const PREMIUM_MONTHLY_AMOUNT_PAISE = 19_900;
export const PREMIUM_PLAN = "premium_monthly";

function requireRazorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay is not configured.");
  }

  return { keyId, keySecret };
}

export function getRazorpayClient() {
  const { keyId, keySecret } = requireRazorpayConfig();
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export function getRazorpayKeyId() {
  return requireRazorpayConfig().keyId;
}

function signaturesMatch(expected: string, received: string) {
  const expectedBuffer = Buffer.from(expected, "hex");
  const receivedBuffer = Buffer.from(received, "hex");

  return (
    expectedBuffer.length === receivedBuffer.length &&
    crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
  );
}

export function verifyCheckoutSignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}) {
  const { keySecret } = requireRazorpayConfig();
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return signaturesMatch(expected, signature);
}

export function verifyWebhookSignature(payload: string, signature: string | null) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!webhookSecret || !signature) {
    return false;
  }

  const expected = crypto.createHmac("sha256", webhookSecret).update(payload).digest("hex");
  return signaturesMatch(expected, signature);
}

export async function createPendingPayment({
  userId,
  orderId,
  amount,
  currency,
}: {
  userId: string;
  orderId: string;
  amount: number;
  currency: string;
}) {
  const { error } = await getSupabaseAdmin().from("payments").insert({
    user_id: userId,
    razorpay_order_id: orderId,
    plan: PREMIUM_PLAN,
    amount,
    currency,
  });

  if (error) {
    throw error;
  }
}

export async function activatePremiumPayment({
  orderId,
  paymentId,
  userId,
}: {
  orderId: string;
  paymentId: string;
  userId?: string;
}) {
  const { data, error } = await getSupabaseAdmin().rpc("activate_premium_payment", {
    p_order_id: orderId,
    p_payment_id: paymentId,
    p_user_id: userId ?? null,
  });

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error("Payment order was not found for this user.");
  }
}

export async function markPaymentFailed(orderId: string, paymentId?: string) {
  const { error } = await getSupabaseAdmin().rpc("mark_payment_failed", {
    p_order_id: orderId,
    p_payment_id: paymentId ?? null,
  });

  if (error) {
    throw error;
  }
}
