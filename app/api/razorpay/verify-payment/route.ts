import { activatePremiumPayment, verifyCheckoutSignature } from "@/lib/payments";
import { requireApiUser } from "@/lib/server-auth";

export const runtime = "nodejs";

function getRequiredString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const auth = await requireApiUser(request);

  if ("response" in auth) {
    return auth.response;
  }

  try {
    const body = await request.json();
    const orderId = getRequiredString(body.razorpay_order_id);
    const paymentId = getRequiredString(body.razorpay_payment_id);
    const signature = getRequiredString(body.razorpay_signature);

    if (!orderId || !paymentId || !signature) {
      return Response.json({ error: "Missing payment confirmation fields." }, { status: 400 });
    }

    if (!verifyCheckoutSignature({ orderId, paymentId, signature })) {
      return Response.json({ error: "Payment verification failed." }, { status: 400 });
    }

    await activatePremiumPayment({
      orderId,
      paymentId,
      userId: auth.user.id,
    });

    return Response.json({ success: true, premium: true });
  } catch (error) {
    console.error("Razorpay payment verification failed:", error);
    return Response.json({ error: "Unable to confirm payment." }, { status: 500 });
  }
}
