export async function endOfDayProcessor() {
  console.log('[EOD Processor] Iniciando validación de fin de día...');

  // 1. Obtener todas las cuentas activas
  // const activeAccounts = await prisma.account.findMany({ where: { status: 'ACTIVE', type: 'CHALLENGE' }, include: { plan: true } });
  
  // Mock account
  const mockAccount = {
    id: 'PE-10492',
    currentBalance: 54200,
    startingBalance: 50000,
    daysTraded: 5,
    plan: {
      profitTarget: 4000,
      minDays: 5
    }
  };

  const accountsToProcess = [mockAccount];

  for (const account of accountsToProcess) {
    // 2. Verificar Objetivo de Ganancia
    const targetBalance = account.startingBalance + account.plan.profitTarget;
    
    if (account.currentBalance >= targetBalance) {
      // 3. Verificar Días Mínimos Operados
      if (account.daysTraded >= account.plan.minDays) {
        console.log(`[EOD Processor] ¡Cuenta ${account.id} APROBADA! (Passed)`);
        
        // 4. Cambiar estado a PASSED en la BD
        // await prisma.account.update({ where: { id: account.id }, data: { status: 'PASSED' } });
        
        // 5. Enviar correo de felicitaciones y cobrar Tarifa de Activación
        console.log(`[EOD Processor] Enviando correo para pago de Tarifa de Activación.`);
      } else {
        console.log(`[EOD Processor] Cuenta ${account.id} alcanzó objetivo pero le faltan días (${account.daysTraded}/${account.plan.minDays}).`);
      }
    }
  }

  // 6. Resetear Daily Loss (Highest Balance del día anterior)
  // await prisma.account.updateMany({ data: { startingBalanceForDay: prisma.account.fields.currentBalance } })
  console.log('[EOD Processor] Reseteo de balance diario inicial completado.');
}
