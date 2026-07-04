import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { planId, discountCode } = body;

    if (!planId) {
      return NextResponse.json(
        { success: false, error: "Plan ID is required" },
        { status: 400 }
      );
    }

    // Aquí consultaríamos a Prisma:
    // const plan = await prisma.plan.findUnique({ where: { id: planId } });
    
    // Mock del plan para continuar el flujo
    const mockPlanPrice = 149; // Precio base
    let finalPrice = mockPlanPrice;

    if (discountCode === 'ELITE20') {
      finalPrice = finalPrice * 0.8; // 20% off
    }

    // Integración con Stripe o Cripto (Crypto) iría aquí:
    // const session = await stripe.checkout.sessions.create({ ... });
    
    // Devolvemos una URL segura ficticia para la pasarela de pagos
    const secureCheckoutUrl = `https://checkout.stripe.com/pay/cs_test_mock_${planId}_${Date.now()}`;

    return NextResponse.json({
      success: true,
      data: {
        planId,
        originalPrice: mockPlanPrice,
        finalPrice,
        checkoutUrl: secureCheckoutUrl
      }
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
