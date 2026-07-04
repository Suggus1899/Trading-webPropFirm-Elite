import { NextResponse } from 'next/server';
import crypto from 'crypto';

// In a real app, you would use Prisma to create an Order
// import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { planId, name, email, country } = body;

    if (!planId || !name || !email) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 1. Fetch the plan details from the database (mocked for now)
    const mockPlans = {
      'plan-25k': { price: 149, name: '$25,000 Challenge' },
      'plan-50k': { price: 299, name: '$50,000 Challenge' },
      'plan-100k': { price: 499, name: '$100,000 Challenge' },
    };

    const plan = mockPlans[planId as keyof typeof mockPlans];
    if (!plan) {
      return NextResponse.json({ success: false, error: 'Plan not found' }, { status: 404 });
    }

    // 2. Create an Order in the database with status PENDING
    // const order = await prisma.order.create({
    //   data: {
    //     userId: "mock-user-id", // Assume the user is logged in
    //     planId: planId,
    //     amount: plan.price,
    //     currency: 'USD',
    //     status: 'PENDING',
    //     paymentMethod: 'crypto'
    //   }
    // });
    const orderId = crypto.randomUUID(); // Mock order ID

    // 3. Call Coinbase Commerce API to create a charge
    const coinbaseApiKey = process.env.COINBASE_COMMERCE_API_KEY || 'mock-api-key';
    
    // Using mock data since we don't have a real API key for testing
    const coinbaseChargeUrl = 'https://api.commerce.coinbase.com/charges';
    const payload = {
      name: `PropFirm Elite - ${plan.name}`,
      description: `Purchase of ${plan.name} by ${name} (${email})`,
      local_price: {
        amount: plan.price.toString(),
        currency: 'USD',
      },
      pricing_type: 'fixed_price',
      metadata: {
        orderId: orderId,
        planId: planId,
        customerName: name,
        customerEmail: email,
      },
      redirect_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/cancel`,
    };

    /* Real implementation:
    const response = await fetch(coinbaseChargeUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CC-Api-Key': coinbaseApiKey,
        'X-CC-Version': '2018-03-22',
      },
      body: JSON.stringify(payload),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create Coinbase Commerce charge');
    }
    
    const data = await response.json();
    const hostedUrl = data.data.hosted_url;
    */

    // Mock response for now
    const hostedUrl = `https://commerce.coinbase.com/charges/mock-charge-${orderId}`;

    // 4. Update the Order with the providerOrderId and hostedUrl
    // await prisma.order.update({
    //   where: { id: order.id },
    //   data: { providerOrderId: "mock-charge-id", hostedUrl }
    // });

    return NextResponse.json({
      success: true,
      data: {
        orderId,
        hostedUrl,
      }
    });

  } catch (error: any) {
    console.error('Error creating crypto payment:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
