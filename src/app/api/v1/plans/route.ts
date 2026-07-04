import { NextResponse } from 'next/server';

export async function GET() {
  // En un entorno de producción, aquí usaríamos Prisma para consultar la base de datos:
  // const plans = await prisma.plan.findMany({ where: { isActive: true } });
  
  // Por ahora, simulamos la respuesta de la base de datos
  const activePlans = [
    {
      id: "plan-25k",
      name: "$25,000",
      purchasePrice: 149,
      profitTarget: 2000,
      dailyLossLimit: 1000,
      maxTrailingDrawdown: 1500,
      maxContracts: 3,
      consistencyPercentage: 30,
      isActive: true
    },
    {
      id: "plan-50k",
      name: "$50,000",
      purchasePrice: 299,
      profitTarget: 4000,
      dailyLossLimit: 2000,
      maxTrailingDrawdown: 3000,
      maxContracts: 5,
      consistencyPercentage: 30,
      isActive: true
    },
    {
      id: "plan-100k",
      name: "$100,000",
      purchasePrice: 499,
      profitTarget: 8000,
      dailyLossLimit: 4000,
      maxTrailingDrawdown: 6000,
      maxContracts: 10,
      consistencyPercentage: 30,
      isActive: true
    }
  ];

  return NextResponse.json({
    success: true,
    data: activePlans
  });
}
