import {
  createPendingPayment,
  getRazorpayClient,
  getRazorpayKeyId,
  PREMIUM_MONTHLY_AMOUNT_PAISE,
  PREMIUM_PLAN,
} from "@/lib/payments";
import { requireApiUser } from "@/lib/server-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const auth = await requireApiUser(request);

  if ("response" in auth) {
    return auth.response;
  }

  try {
    const order = await getRazorpayClient().orders.create({
      amount: PREMIUM_MONTHLY_AMOUNT_PAISE,
      currency: "INR",
      receipt: `creator_${auth.user.id.slice(0, 8)}_${Date.now()}`,
      notes: {
        plan: PREMIUM_PLAN,
        user_id: auth.user.id,
      },
    });

    await createPendingPayment({
      userId: auth.user.id,
      orderId: order.id,
     amount: Number(order.amount),
      currency: order.currency,
    });

    return Response.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: getRazorpayKeyId(),
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return Response.json({ error: "Unable to initialize payment." }, { status: 503 });
  }
}
