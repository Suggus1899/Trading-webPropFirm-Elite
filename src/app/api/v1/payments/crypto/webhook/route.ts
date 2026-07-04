import { NextResponse } from 'next/server';
import crypto from 'crypto';

// import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-cc-webhook-signature');
    const sharedSecret = process.env.COINBASE_COMMERCE_WEBHOOK_SECRET || 'mock-secret';

    if (!signature) {
      return NextResponse.json({ error: 'No signature provided' }, { status: 400 });
    }

    /* Real signature verification:
    try {
      const hmac = crypto.createHmac('sha256', sharedSecret);
      hmac.update(rawBody);
      const calculatedSignature = hmac.digest('hex');
      
      if (signature !== calculatedSignature) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
      }
    } catch (error) {
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
    }
    */

    const event = JSON.parse(rawBody);

    // Only process charge:confirmed or charge:resolved events
    if (event.type === 'charge:confirmed' || event.type === 'charge:resolved') {
      const charge = event.data;
      const metadata = charge.metadata;
      
      if (!metadata || !metadata.orderId) {
        return NextResponse.json({ error: 'No orderId in metadata' }, { status: 400 });
      }

      console.log(`Payment confirmed for Order: ${metadata.orderId}`);

      // 1. Update Order status to COMPLETED
      // await prisma.order.update({
      //   where: { id: metadata.orderId },
      //   data: { status: 'COMPLETED' }
      // });

      // 2. Provision the challenge account for the user
      // const order = await prisma.order.findUnique({ where: { id: metadata.orderId } });
      // if (order) {
      //   await prisma.account.create({
      //     data: {
      //       userId: order.userId,
      //       planId: order.planId,
      //       type: 'CHALLENGE',
      //       status: 'ACTIVE',
      //       currentBalance: 50000, // Look up from Plan
      //       highestBalance: 50000,
      //     }
      //   });
      // }
    }

    if (event.type === 'charge:failed') {
      const charge = event.data;
      const metadata = charge.metadata;
      
      if (metadata && metadata.orderId) {
        console.log(`Payment failed for Order: ${metadata.orderId}`);
        // await prisma.order.update({
        //   where: { id: metadata.orderId },
        //   data: { status: 'FAILED' }
        // });
      }
    }

    return NextResponse.json({ received: true });

  } catch (error: any) {
    console.error('Error processing crypto webhook:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
