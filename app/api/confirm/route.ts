import Stripe from 'stripe';
import { redirect } from 'next/navigation';
import { type NextRequest } from 'next/server';

import db from '@/utils/db';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const GET = async (req: NextRequest) => {
  const { searchParams } = new URL(req.url);

  const sessionId = searchParams.get('session_id');

  if (!sessionId) {
    return Response.json({ error: 'Missing session ID' }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const orderId = session.metadata?.orderId;
    const cartId = session.metadata?.cartId;

    if (
      session.status === 'complete' &&
      session.payment_status === 'paid' &&
      orderId &&
      cartId
    ) {
      await db.order.update({
        where: { id: orderId },
        data: { isPaid: true },
      });

      await db.cart.delete({
        where: { id: cartId },
      });
    }
  } catch (error) {
    console.error('Payment confirmation error:', error);

    return Response.json(
      { error: 'Payment confirmation failed' },
      { status: 500 },
    );
  }

  redirect('/orders');
};
