import { brokerStream } from './broker-stream';

export class CopyInjector {
  private isMasterActive = true;
  private corporateAccountId = 'CORP-MASTER-001';

  constructor() {
    console.log('[CopyInjector] Iniciando Motor de Copytrading A-Book...');
    this.listenForTrades();
  }

  private listenForTrades() {
    // Interceptamos órdenes de los traders a través del stream del broker
    // En una implementación real, escucharíamos 'ORDER_FILL'
    brokerStream.on('ORDER_FILL', async (order: any) => {
      if (!this.isMasterActive) return;

      // Verificamos si la cuenta del trader está configurada para ser copiada
      // const copyConfig = await prisma.traderCopyConfig.findUnique({ where: { accountId: order.accountId, isActive: true } });
      const copyConfig = { accountId: 'PE-10492', multiplier: 10, isActive: true }; // Mock
      
      if (order.accountId === copyConfig.accountId && copyConfig.isActive) {
        
        // Validación de seguridad obligatoria (Mínimo x5)
        if (copyConfig.multiplier < 5) {
          console.error(`[CopyInjector] ERROR CRÍTICO: Multiplicador ${copyConfig.multiplier} es menor al mínimo permitido (x5). Abortando copia.`);
          return;
        }

        const newQty = order.qty * copyConfig.multiplier;
        
        console.log(`[CopyInjector] Interceptada orden de ${order.accountId}: ${order.action} ${order.qty} ${order.symbol}`);
        console.log(`[CopyInjector] Multiplicador x${copyConfig.multiplier}. Inyectando ${newQty} contratos a la cuenta Master ${this.corporateAccountId}`);
        
        // Inyectar orden inmediatamente a la cuenta corporativa
        const startTime = Date.now();
        await brokerStream.placeOrder(this.corporateAccountId, order.symbol, order.action, newQty);
        const latency = Date.now() - startTime;
        
        console.log(`[CopyInjector] Orden replicada exitosamente en ${latency}ms.`);
      }
    });
  }
}
