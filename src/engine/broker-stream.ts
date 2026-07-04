import { EventEmitter } from 'events';

// Stub del stream de WebSockets institucionales del broker (Tradovate/Rithmic)
class BrokerStream extends EventEmitter {
  private connected: boolean = false;
  private ws: any = null;

  constructor() {
    super();
  }

  public connect() {
    console.log('[BrokerStream] Conectando a los WebSockets del Broker...');
    // ws = new WebSocket('wss://api.tradovate.com/v1/websocket');
    this.connected = true;
    
    // Simulamos la llegada de actualizaciones de equity cada cierto tiempo
    setInterval(() => {
      this.simulateEquityUpdate();
    }, 5000); // 5 segundos
  }

  public disconnect() {
    console.log('[BrokerStream] Desconectando...');
    this.connected = false;
  }

  public async liquidateAccount(accountId: string, reason: string) {
    console.log(`[BrokerStream] 🚨 ENVIANDO COMANDO LIQUIDATE A CUENTA ${accountId}`);
    console.log(`[BrokerStream] Razón: ${reason}`);
    // await this.ws.send(JSON.stringify({ action: 'liquidate', account: accountId }));
    return true;
  }

  public async placeOrder(accountId: string, symbol: string, action: string, qty: number) {
    console.log(`[BrokerStream] 🛒 ORDEN ENVIADA - Cuenta: ${accountId} | ${action} ${qty} ${symbol}`);
    // await this.ws.send(...)
    return true;
  }

  private simulateEquityUpdate() {
    if (!this.connected) return;

    // Simular fluctuación en una cuenta activa
    const mockAccountId = 'PE-10555';
    const fluctuation = (Math.random() * 200) - 100; // Fluctuación entre -$100 y +$100
    
    this.emit('ACCOUNT_UPDATE', {
      accountId: mockAccountId,
      equityDelta: fluctuation,
      timestamp: Date.now()
    });
  }
}

export const brokerStream = new BrokerStream();
