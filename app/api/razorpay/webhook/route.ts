import {
  activatePremiumPayment,
  markPaymentFailed,
  verifyWebhookSignature,
} from "@/lib/payments";

export const runtime = "nodejs";

type RazorpayWebhook = {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
      };
    };
  };
};

export async function POST(request: Request) {
  const payload = await request.text();

  if (!verifyWebhookSignature(payload, request.headers.get("x-razorpay-signature"))) {
    return Response.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  try {
    const event = JSON.parse(payload) as RazorpayWebhook;
    const payment = event.payload?.payment?.entity;
    const orderId = payment?.order_id;
    const paymentId = payment?.id;

    if (!orderId || !paymentId) {
      return Response.json({ received: true });
    }

    if (event.event === "payment.captured") {
      await activatePremiumPayment({ orderId, paymentId });
    } else if (event.event === "payment.failed") {
      await markPaymentFailed(orderId, paymentId);
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Razorpay webhook processing failed:", error);
    return Response.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
