import { brokerStream } from './broker-stream';

// Interfaz para definir el estado en caché de la cuenta (en la vida real estaría en Redis)
interface AccountState {
  id: string;
  startingBalance: number;
  currentEquity: number;
  highestBalance: number;
  plan: {
    dailyLossLimit: number;
    maxTrailingDrawdown: number;
  };
}

// Simulamos una base de datos en memoria para el motor de riesgo
const activeAccounts: Record<string, AccountState> = {
  'PE-10555': {
    id: 'PE-10555',
    startingBalance: 25000,
    currentEquity: 25000,
    highestBalance: 25000,
    plan: {
      dailyLossLimit: 1000,
      maxTrailingDrawdown: 1500
    }
  }
};

export class RiskEngine {
  constructor() {
    console.log('[RiskEngine] Inicializando Motor de Riesgo de Alta Velocidad...');
    this.listenToBroker();
  }

  private listenToBroker() {
    brokerStream.on('ACCOUNT_UPDATE', async (data: { accountId: string, equityDelta: number }) => {
      const account = activeAccounts[data.accountId];
      if (!account) return;

      // Actualizamos la equity
      account.currentEquity += data.equityDelta;

      // Actualizamos el highestBalance si aplica
      if (account.currentEquity > account.highestBalance) {
        account.highestBalance = account.currentEquity;
      }

      await this.evaluateRisk(account);
    });
  }

  private async evaluateRisk(account: AccountState) {
    // 1. Evaluación de Pérdida Diaria (Daily Loss)
    const dailyLoss = account.startingBalance - account.currentEquity;
    if (dailyLoss >= account.plan.dailyLossLimit) {
      await this.triggerLiquidation(account.id, `Violación de Daily Loss (Pérdida de hoy: $${dailyLoss.toFixed(2)})`);
      return;
    }

    // 2. Evaluación de Drawdown Máximo Dinámico (Trailing Drawdown)
    const trailingLimit = account.highestBalance - account.plan.maxTrailingDrawdown;
    if (account.currentEquity <= trailingLimit) {
      await this.triggerLiquidation(account.id, `Violación de Trailing Drawdown (Equity: $${account.currentEquity.toFixed(2)} <= Límite: $${trailingLimit.toFixed(2)})`);
      return;
    }
  }

  private async triggerLiquidation(accountId: string, reason: string) {
    // Marcamos la cuenta como liquidada para no procesar más
    delete activeAccounts[accountId];

    // 1. Ejecutar comando de liquidación en el Broker
    await brokerStream.liquidateAccount(accountId, reason);

    // 2. Actualizar estado en Base de Datos
    console.log(`[RiskEngine] Guardando estado FAILED en la BD para la cuenta ${accountId}`);
    // await prisma.account.update({ where: { id: accountId }, data: { status: 'FAILED' } })

    // 3. Notificar al frontend vía WebSockets (Redis Pub/Sub)
    console.log(`[RiskEngine] Enviando evento de liquidación al Dashboard del Trader...`);
  }
}
