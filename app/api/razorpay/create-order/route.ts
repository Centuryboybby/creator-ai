import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export const runtime = 'nodejs';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const amount = Math.round(Number(body?.amount));

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: 'A valid positive amount is required.' },
        { status: 400 },
      );
    }

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured.' },
        { status: 500 },
      );
    }

    const order = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error: unknown) {
    console.error('Razorpay order creation failed:', error);

    const message = error instanceof Error ? error.message : 'Failed to create Razorpay order.';

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
