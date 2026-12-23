import Stripe from 'stripe';
import { NextRequest } from 'next/server';
import db from '@/utils/db';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const POST = async (req: NextRequest) => {
  try {
    const { orderId, cartId } = await req.json();

    if (!orderId || !cartId) {
      return Response.json(
        { error: 'Missing orderId or cartId' },
        { status: 400 },
      );
    }

    const order = await db.order.findUnique({
      where: { id: orderId },
    });

    const cart = await db.cart.findUnique({
      where: { id: cartId },
      include: {
        cartItems: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order || !cart) {
      return Response.json(
        { error: 'Order or cart not found' },
        { status: 404 },
      );
    }

    if (cart.cartItems.length === 0) {
      return Response.json({ error: 'Your cart is empty' }, { status: 400 });
    }

    const line_items = cart.cartItems.map((cartItem) => ({
      quantity: cartItem.amount,
      price_data: {
        currency: 'usd',
        product_data: {
          name: cartItem.product.name,
          images: [cartItem.product.image],
        },
        unit_amount: Math.round(cartItem.product.price * 100),
      },
    }));

    const websiteUrl = process.env.NEXT_PUBLIC_WEBSITE_URL;

    if (!websiteUrl) {
      throw new Error('NEXT_PUBLIC_WEBSITE_URL is not configured');
    }

    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded_page',
      metadata: {
        orderId,
        cartId,
      },
      line_items,
      mode: 'payment',
      return_url: `${websiteUrl}/api/confirm?session_id={CHECKOUT_SESSION_ID}`,
    });

    if (!session.client_secret) {
      throw new Error('Stripe did not return a client secret');
    }

    return Response.json({
      clientSecret: session.client_secret,
    });
  } catch (error) {
    console.error('Stripe checkout error:', error);

    return Response.json(
      { error: 'Unable to create checkout session' },
      { status: 500 },
    );
  }
};
