// Professional-Grade Signal Monitoring System
// Based on research from LuxAlgo®, Binance, Polygon.io, and professional trading platforms

export interface ProfessionalSignalEntry {
  id: string;
  timestamp: number;
  symbol: string;
  timeframe: string;
  signal: -1 | 0 | 1;
  signalText: 'SELL' | 'HOLD' | 'BUY' | 'BUY*' | 'SELL*';
  confidence: number;
  entryPrice: number;
  target: number;
  stopLoss: number;
  riskRewardRatio: number;
  strategy: string;
  
  // Professional tracking fields
  status: 'active' | 'completed' | 'cancelled';
  outcome?: 'won' | 'lost' | 'pending';
  profitLoss?: number;
  
  // Multi-layer monitoring conditions
  monitoringConditions: {
    targetHit: boolean;
    stopHit: boolean;
    trendReversal: boolean;
    timeBasedExit: boolean;
    manualExit: boolean;
  };
  
  // Real-time tracking
  currentPrice?: number;
  highestPrice?: number;
  lowestPrice?: number;
  peakGain?: number;
  maxLoss?: number;
  
  // Entry validation (professional pattern)
  entryValid: boolean;
  entryTime?: number;
  entryConfirmation?: boolean;
}

// WebSocket-based real-time price feed manager
class RealTimePriceFeed {
  private websocket: WebSocket | null = null;
  private subscriptions = new Map<string, (price: number, timestamp: number) => void>();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;

  constructor(private symbol: string) {}

  async connect(): Promise<void> {
    try {
      // Use Kraken WebSocket API for real-time price monitoring
      const symbolMap: Record<string, string> = {
        'BTC/USDT': 'BTC/USD',
        'ETH/USDT': 'ETH/USD',
        'ADA/USDT': 'ADA/USD',
        'SOL/USDT': 'SOL/USD',
        'DOT/USDT': 'DOT/USD'
      };
      
      const krakenSymbol = symbolMap[this.symbol];
      if (!krakenSymbol) {
        throw new Error(`Symbol ${this.symbol} not supported by Kraken WebSocket`);
      }
      
      const wsUrl = 'wss://ws.kraken.com';
      
      console.log(`🔌 Connecting to Kraken WebSocket for ${this.symbol} (${krakenSymbol})`);
      this.websocket = new WebSocket(wsUrl);
      
      this.websocket.onopen = () => {
        console.log(`✅ Connected to Kraken WebSocket for ${this.symbol}`);
        this.reconnectAttempts = 0;
        
        // Subscribe to ticker data
        const subscribeMessage = {
          event: 'subscribe',
          pair: [krakenSymbol],
          subscription: {
            name: 'ticker'
          }
        };
        
        this.websocket!.send(JSON.stringify(subscribeMessage));
      };

      this.websocket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        // Kraken ticker format: [channelID, { 'c': ['last_price', 'lot_volume'], ... }, 'ticker', 'symbol']
        if (Array.isArray(data) && data.length >= 4 && data[2] === 'ticker') {
          const tickerData = data[1];
          
          if (tickerData.c && tickerData.c[0]) { // 'c' array contains current price
            const price = parseFloat(tickerData.c[0]);
            const timestamp = Date.now();
            
            // Notify all subscribers
            this.subscriptions.forEach(callback => {
              callback(price, timestamp);
            });
          }
        }
      };

      this.websocket.onerror = (error) => {
        console.error(`❌ WebSocket error for ${this.symbol}:`, error);
        this.handleReconnect();
      };

      this.websocket.onclose = () => {
        console.log(`🔌 WebSocket disconnected for ${this.symbol}`);
        this.handleReconnect();
      };

    } catch (error) {
      console.error(`❌ Failed to connect WebSocket for ${this.symbol}:`, error);
      console.log(`📝 WebSocket connection failed - real-time monitoring unavailable`);
      console.log(`💡 Check if Kraken WebSocket is accessible`);
      this.handleReconnect();
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`🔄 Reconnecting WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect();
      }, this.reconnectInterval * this.reconnectAttempts);
    }
  }

  subscribe(callback: (price: number, timestamp: number) => void): () => void {
    const id = Math.random().toString(36);
    this.subscriptions.set(id, callback);
    
    // Return unsubscribe function
    return () => {
      this.subscriptions.delete(id);
    };
  }

  disconnect(): void {
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }
    this.subscriptions.clear();
  }
}

// Professional signal monitoring manager
export class ProfessionalSignalManager {
  private signals = new Map<string, ProfessionalSignalEntry>();
  private priceFeeds = new Map<string, RealTimePriceFeed>();
  private monitoringInterval: NodeJS.Timeout | null = null;
  private creationLock = new Set<string>(); // Set-based signal creation lock with unique hashes
  
  // Multi-layer monitoring thresholds (based on professional research)
  private readonly MONITORING_INTERVAL = 1000; // 1 second for real-time monitoring
  private readonly TIME_BASED_EXIT_HOURS = 24; // Exit after 24 hours if no resolution
  private readonly TREND_REVERSAL_THRESHOLD = 0.02; // 2% price reversal triggers exit
  
  constructor() {
    this.loadSignalsFromHistory(); // Load existing signals from localStorage
    this.startProfessionalMonitoring();
  }

  // Add signal with professional validation (private method with Set-based lock)
  private addSignalInternal(signalData: Partial<ProfessionalSignalEntry>): string {
    // Create unique signal hash for deduplication
    const signalHash = `${signalData.symbol}-${signalData.timeframe}-${signalData.signal}-${Math.round(signalData.entryPrice || 0)}`;
    
    console.log('🚨 [SIGNAL MANAGER] addSignalInternal called');
    console.log('🚨 [SIGNAL MANAGER] Signal data:', signalData);
    console.log('🚨 [SIGNAL MANAGER] Signal hash:', signalHash);
    console.log('🚨 [SIGNAL MANAGER] Current lock set:', Array.from(this.creationLock));
    
    // Check if this specific signal is already being created
    if (this.creationLock.has(signalHash)) {
      console.log('🚨 [SIGNAL MANAGER] BLOCKED - Duplicate signal creation prevented:', signalHash);
      return ''; // Return empty string to indicate failure
    }
    
    // Mark this signal as being created
    this.creationLock.add(signalHash);
    console.log('🚨 [SIGNAL MANAGER] Added to lock set:', signalHash);
    
    try {
      const id = this.generateSignalId();
      
      const professionalSignal: ProfessionalSignalEntry = {
        id,
        timestamp: Date.now(),
        symbol: signalData.symbol || 'BTC/USDT',
        timeframe: signalData.timeframe || '1h',
        signal: signalData.signal || 0,
        signalText: signalData.signalText || 'HOLD',
        confidence: signalData.confidence || 0,
        entryPrice: signalData.entryPrice || 0,
        target: signalData.target || 0,
        stopLoss: signalData.stopLoss || 0,
        riskRewardRatio: signalData.riskRewardRatio || 2,
        strategy: signalData.strategy || 'Combined',
        
        status: 'active',
        outcome: 'pending',
        
        monitoringConditions: {
          targetHit: false,
          stopHit: false,
          trendReversal: false,
          timeBasedExit: false,
          manualExit: false
        },
        
        // Initialize tracking
        currentPrice: signalData.entryPrice,
        highestPrice: signalData.entryPrice,
        lowestPrice: signalData.entryPrice,
        peakGain: 0,
        maxLoss: 0,
        
        // Entry validation
        entryValid: false,
        entryTime: Date.now()
      };

      this.signals.set(id, professionalSignal);
      
      // Start real-time monitoring for this symbol
      this.startSymbolMonitoring(professionalSignal.symbol);
      
      console.log(`🎯 Professional Signal Added: ${professionalSignal.signalText} ${professionalSignal.symbol} @ ${professionalSignal.entryPrice}`);
      
      return id;
    } finally {
      // Remove signal from lock set after creation (or after error)
      console.log('🚨 [SIGNAL MANAGER] Removing from lock set:', signalHash);
      this.creationLock.delete(signalHash);
      console.log('🚨 [SIGNAL MANAGER] Lock set after removal:', Array.from(this.creationLock));
    }
  }
  
  // Public method for signal creation with duplicate prevention
  addSignal(signalData: Partial<ProfessionalSignalEntry>): string {
    const signalId = this.addSignalInternal(signalData);
    if (signalId) {
      console.log(`✅ Signal successfully created: ${signalId}`);
    }
    return signalId;
  }
  
  // Public method to check if a specific signal is being created
  isSignalBeingCreated(signalData: Partial<ProfessionalSignalEntry>): boolean {
    const signalHash = `${signalData.symbol}-${signalData.timeframe}-${signalData.signal}-${Math.round(signalData.entryPrice || 0)}`;
    const isLocked = this.creationLock.has(signalHash);
    console.log('🚨 [SIGNAL MANAGER] isSignalBeingCreated check:', {
      signalData,
      signalHash,
      isLocked,
      currentLockSet: Array.from(this.creationLock)
    });
    return isLocked;
  }

  // Public method to check if any signal creation is in progress
  isSignalCreationInProgress(): boolean {
    return this.creationLock.size > 0;
  }

  private startSymbolMonitoring(symbol: string): void {
    if (!this.priceFeeds.has(symbol)) {
      const feed = new RealTimePriceFeed(symbol);
      
      feed.subscribe((price, timestamp) => {
        this.handleRealTimePriceUpdate(symbol, price, timestamp);
      });
      
      feed.connect();
      this.priceFeeds.set(symbol, feed);
    }
  }

  private handleRealTimePriceUpdate(symbol: string, price: number, timestamp: number): void {
    // Update all active signals for this symbol
    this.signals.forEach((signal, signalId) => {
      if (signal.symbol === symbol && signal.status === 'active') {
        const wasPriceChanged = signal.currentPrice !== price;
        this.updateSignalRealtimeData(signal, price, timestamp);
        this.checkProfessionalExitConditions(signal);
        
        // Debug logging for signal status changes
        if (wasPriceChanged) {
          console.log(`📈 Signal ${signalId}: ${signal.symbol} @ ${price} (${signal.signalText}, Status: ${signal.status})`);
        }
      }
    });
  }

  private updateSignalRealtimeData(signal: ProfessionalSignalEntry, price: number, timestamp: number): void {
    // Update real-time tracking data
    const previousPrice = signal.currentPrice;
    signal.currentPrice = price;
    signal.highestPrice = Math.max(signal.highestPrice || 0, price);
    signal.lowestPrice = Math.min(signal.lowestPrice || 0, price);
    
    // Calculate peak performance and current P&L
    if (signal.signal === 1) { // BUY signal
      signal.peakGain = Math.max(signal.peakGain || 0, price - signal.entryPrice);
      signal.maxLoss = Math.min(signal.maxLoss || 0, price - signal.entryPrice);
      signal.profitLoss = price - signal.entryPrice; // Current P&L for BUY
    } else if (signal.signal === -1) { // SELL signal
      signal.peakGain = Math.max(signal.peakGain || 0, signal.entryPrice - price);
      signal.maxLoss = Math.min(signal.maxLoss || 0, signal.entryPrice - price);
      signal.profitLoss = signal.entryPrice - price; // Current P&L for SELL
    }
    
    // Debug logging for price changes and P&L validation
    if (price !== previousPrice && price > 0) {
      const expectedPL = signal.signal === 1 ? 
        price - signal.entryPrice : 
        signal.entryPrice - price;
      
      console.log(`💰 P&L Validation for ${signal.symbol}:`, {
        signal: signal.signalText,
        entry: signal.entryPrice.toFixed(2),
        current: price.toFixed(2),
        expectedPL: expectedPL.toFixed(2),
        calculatedPL: signal.profitLoss?.toFixed(2),
        direction: signal.signal === 1 ? 'BUY' : 'SELL',
        target: signal.target.toFixed(2),
        stop: signal.stopLoss.toFixed(2)
      });
    }
    
    // Entry validation (professional pattern)
    this.validateEntryConditions(signal, timestamp);
  }

  private validateEntryConditions(signal: ProfessionalSignalEntry, timestamp: number): void {
    // Professional pattern: Wait for price confirmation after entry
    const timeSinceEntry = timestamp - (signal.entryTime || timestamp);
    const entryValidPeriod = 60000; // 1 minute confirmation window
    
    if (timeSinceEntry >= entryValidPeriod) {
      signal.entryValid = true;
      signal.entryConfirmation = true;
    }
  }

  private checkProfessionalExitConditions(signal: ProfessionalSignalEntry): void {
    if (!signal.currentPrice || !signal.entryValid) return;
    
    const currentPrice = signal.currentPrice;
    
    // Multi-layer exit condition checking (professional pattern)
    
    // 1. Target Hit Detection
    if (signal.signal === 1) { // BUY signal
      if (currentPrice >= signal.target) {
        signal.monitoringConditions.targetHit = true;
        this.closeSignal(signal, 'won', 'Target Hit');
      } else if (currentPrice <= signal.stopLoss) {
        signal.monitoringConditions.stopHit = true;
        this.closeSignal(signal, 'lost', 'Stop Loss Hit');
      }
    } else if (signal.signal === -1) { // SELL signal
      if (currentPrice <= signal.target) {
        signal.monitoringConditions.targetHit = true;
        this.closeSignal(signal, 'won', 'Target Hit');
      } else if (currentPrice >= signal.stopLoss) {
        signal.monitoringConditions.stopHit = true;
        this.closeSignal(signal, 'lost', 'Stop Loss Hit');
      }
    }
    
    // 2. Trend Reversal Detection (professional pattern)
    this.checkTrendReversal(signal);
    
    // 3. Time-Based Exit (professional pattern)
    this.checkTimeBasedExit(signal);
  }

  private checkTrendReversal(signal: ProfessionalSignalEntry): void {
    if (!signal.currentPrice || !signal.highestPrice || !signal.lowestPrice) return;
    
    const currentPrice = signal.currentPrice;
    const reversalThreshold = signal.entryPrice * this.TREND_REVERSAL_THRESHOLD;
    
    if (signal.signal === 1) { // BUY signal
      // Check for bearish reversal
      if (signal.highestPrice && currentPrice <= signal.highestPrice - reversalThreshold) {
        signal.monitoringConditions.trendReversal = true;
        this.closeSignal(signal, 'lost', 'Trend Reversal');
      }
    } else if (signal.signal === -1) { // SELL signal
      // Check for bullish reversal
      if (signal.lowestPrice && currentPrice >= signal.lowestPrice + reversalThreshold) {
        signal.monitoringConditions.trendReversal = true;
        this.closeSignal(signal, 'lost', 'Trend Reversal');
      }
    }
  }

  private checkTimeBasedExit(signal: ProfessionalSignalEntry): void {
    const timeSinceEntry = Date.now() - (signal.entryTime || Date.now());
    const timeBasedExitMs = this.TIME_BASED_EXIT_HOURS * 60 * 60 * 1000;
    
    if (timeSinceEntry >= timeBasedExitMs) {
      signal.monitoringConditions.timeBasedExit = true;
      this.closeSignal(signal, 'lost', 'Time-Based Exit');
    }
  }

  private closeSignal(signal: ProfessionalSignalEntry, outcome: 'won' | 'lost', reason: string): void {
    if (signal.status !== 'active') return;
    
    signal.status = 'completed';
    signal.outcome = outcome;
    
    // Calculate profit/loss (professional calculation)
    if (signal.currentPrice) {
      if (signal.signal === 1) { // BUY signal
        signal.profitLoss = outcome === 'won' 
          ? signal.target - signal.entryPrice
          : signal.stopLoss - signal.entryPrice;
      } else if (signal.signal === -1) { // SELL signal
        signal.profitLoss = outcome === 'won'
          ? signal.entryPrice - signal.target
          : signal.entryPrice - signal.stopLoss;
      }
    }
    
    console.log(`🎯 Signal ${signal.id} ${outcome.toUpperCase()} (${reason}): ${signal.profitLoss?.toFixed(2)}`);
    
    // Show professional notification
    this.showProfessionalNotification(signal, outcome, reason);
    
    // Update localStorage for persistence
    this.saveSignalToHistory(signal);
  }

  private showProfessionalNotification(signal: ProfessionalSignalEntry, outcome: 'won' | 'lost', reason: string): void {
    const message = outcome === 'won' 
      ? `🎯 TARGET HIT! +$${signal.profitLoss?.toFixed(2)} profit (${reason})`
      : `🛑 STOP HIT! -$${Math.abs(signal.profitLoss || 0).toFixed(2)} loss (${reason})`;
    
    // Professional notification pattern
    if (typeof window !== 'undefined' && (window as any).showBrowserNotification) {
      (window as any).showBrowserNotification(
        `${signal.signalText} Signal ${outcome.toUpperCase()}`,
        message
      );
    }
  }

  private startProfessionalMonitoring(): void {
    this.monitoringInterval = setInterval(() => {
      this.performProfessionalHealthCheck();
    }, this.MONITORING_INTERVAL);
  }

  private performProfessionalHealthCheck(): void {
    // Monitor signal health and performance
    this.signals.forEach((signal) => {
      if (signal.status === 'active') {
        // Check for stuck signals
        this.checkForStuckSignals(signal);
        
        // Log professional monitoring data (for debugging)
        if (Math.random() < 0.01) { // 1% sampling to avoid log spam
          console.log(`📊 Signal ${signal.id}: ${signal.signalText} @ ${signal.currentPrice?.toFixed(2)} (Peak: ${signal.peakGain?.toFixed(2)}, Loss: ${signal.maxLoss?.toFixed(2)})`);
        }
      }
    });
    
    // Validate all signal calculations periodically
    this.validateSignalCalculations();
  }
  
  private checkForStuckSignals(signal: ProfessionalSignalEntry): void {
    // Check if signal has been active for too long without status change
    const timeSinceEntry = Date.now() - (signal.entryTime || Date.now());
    const maxActiveTime = 48 * 60 * 60 * 1000; // 48 hours max
    
    if (timeSinceEntry > maxActiveTime) {
      console.warn(`⚠️ Signal ${signal.id} has been active for ${Math.round(timeSinceEntry / (60 * 60 * 1000))} hours. Consider manual review.`);
    }
    
    // Check if entry validation is stuck
    if (!signal.entryValid) {
      const validationTime = Date.now() - (signal.entryTime || Date.now());
      if (validationTime > 5 * 60 * 1000) { // 5 minutes max
        console.warn(`⚠️ Signal ${signal.id} entry validation stuck. Forcing validation.`);
        signal.entryValid = true;
        signal.entryConfirmation = true;
      }
    }
  }

  // Professional statistics calculation
  getProfessionalStats(): any {
    const activeSignals = Array.from(this.signals.values());
    const completedSignals = activeSignals.filter(s => s.status === 'completed');
    
    return {
      totalSignals: activeSignals.length,
      activeSignals: activeSignals.filter(s => s.status === 'active').length,
      completedSignals: completedSignals.length,
      wonSignals: completedSignals.filter(s => s.outcome === 'won').length,
      lostSignals: completedSignals.filter(s => s.outcome === 'lost').length,
      winRate: completedSignals.length > 0 ? (completedSignals.filter(s => s.outcome === 'won').length / completedSignals.length) * 100 : 0,
      totalProfit: completedSignals.reduce((sum, s) => sum + (s.profitLoss || 0), 0),
      averageProfit: completedSignals.length > 0 ? completedSignals.reduce((sum, s) => sum + (s.profitLoss || 0), 0) / completedSignals.length : 0,
      bestTrade: completedSignals.length > 0 ? Math.max(...completedSignals.map(s => s.profitLoss || 0)) : 0,
      worstTrade: completedSignals.length > 0 ? Math.min(...completedSignals.map(s => s.profitLoss || 0)) : 0
    };
  }

  // Load signals from localStorage history
  private loadSignalsFromHistory(): void {
    try {
      // Load from Professional Signal Manager history
      const professionalSignals = localStorage.getItem('professional_signal_history');
      if (professionalSignals) {
        const signalHistory: ProfessionalSignalEntry[] = JSON.parse(professionalSignals);
        console.log(`📖 Loading ${signalHistory.length} professional signals from localStorage...`);
        
        // Load each signal into memory
        signalHistory.forEach(signal => {
          this.signals.set(signal.id, signal);
        });
      }
      
      // Also load from Chart History system to ensure no signals are missed
      const chartSignals = localStorage.getItem('cryptoTradingSignals_history');
      if (chartSignals) {
        try {
          const chartHistory = JSON.parse(chartSignals);
          console.log(`📊 Found ${chartHistory.length} signals in Chart History system`);
          
          // Convert chart signals to professional format and add any missing ones
          chartHistory.forEach((chartSignal: any) => {
            // Check if this signal already exists in our memory
            if (!this.signals.has(chartSignal.id)) {
              console.log(`🔄 Converting chart signal ${chartSignal.id} to professional format`);
              
              // Convert to ProfessionalSignalEntry format
              const professionalSignal: ProfessionalSignalEntry = {
                id: chartSignal.id,
                timestamp: chartSignal.timestamp,
                symbol: chartSignal.symbol,
                timeframe: chartSignal.timeframe,
                signal: chartSignal.signal,
                signalText: chartSignal.signalText || 'HOLD',
                confidence: chartSignal.confidence || 0,
                entryPrice: chartSignal.entryPrice,
                target: chartSignal.target,
                stopLoss: chartSignal.stopLoss,
                riskRewardRatio: chartSignal.riskRewardRatio || 2,
                strategy: chartSignal.strategy || 'Combined',
                
                status: 'active', // Default to active if not specified
                outcome: 'pending',
                
                monitoringConditions: {
                  targetHit: false,
                  stopHit: false,
                  trendReversal: false,
                  timeBasedExit: false,
                  manualExit: false
                },
                
                // Initialize tracking
                currentPrice: chartSignal.entryPrice,
                highestPrice: chartSignal.entryPrice,
                lowestPrice: chartSignal.entryPrice,
                peakGain: 0,
                maxLoss: 0,
                
                // Entry validation
                entryValid: true, // Chart signals are considered valid
                entryTime: chartSignal.timestamp,
                entryConfirmation: true
              };
              
              this.signals.set(professionalSignal.id, professionalSignal);
              console.log(`✅ Converted and added chart signal: ${professionalSignal.symbol} ${professionalSignal.timeframe}`);
            }
          });
        } catch (chartError) {
          console.warn('❌ Failed to parse Chart History signals:', chartError);
        }
      }
      
      console.log(`✅ Successfully loaded ${this.signals.size} total signals into memory`);
      
      // Validate loaded signals
      this.validateLoadedSignals();
    } catch (error) {
      console.warn('❌ Failed to load signals from history:', error);
    }
  }
  
  // Validate loaded signals data
  private validateLoadedSignals(): void {
    const allSignals = Array.from(this.signals.values());
    console.log(`🔍 Validating ${allSignals.length} loaded signals...`);
    
    allSignals.forEach(signal => {
      // Ensure required fields exist
      if (!signal.id || !signal.symbol || !signal.entryPrice) {
        console.warn(`⚠️ Invalid signal data for ${signal.id}:`, signal);
        return;
      }
      
      // Ensure status is valid
      if (!['active', 'completed', 'cancelled'].includes(signal.status)) {
        signal.status = 'active';
      }
      
      // Ensure outcome is valid for completed signals
      if (signal.status === 'completed' && !['won', 'lost', 'pending'].includes(signal.outcome || '')) {
        signal.outcome = 'pending';
      }
    });
  }

  // Get all signals (for UI display)
  getAllSignals(): ProfessionalSignalEntry[] {
    return Array.from(this.signals.values());
  }

  // Import signal from external system (like Chart History)
  importSignal(signalData: any): string {
    try {
      console.log(`🔄 Importing signal ${signalData.id} from external system...`);
      
      // Convert to ProfessionalSignalEntry format
      const professionalSignal: ProfessionalSignalEntry = {
        id: signalData.id,
        timestamp: signalData.timestamp,
        symbol: signalData.symbol,
        timeframe: signalData.timeframe,
        signal: signalData.signal,
        signalText: signalData.signalText || 'HOLD',
        confidence: signalData.confidence || 0,
        entryPrice: signalData.entryPrice,
        target: signalData.target,
        stopLoss: signalData.stopLoss,
        riskRewardRatio: signalData.riskRewardRatio || 2,
        strategy: signalData.strategy || 'Combined',
        
        status: 'active', // Default to active if not specified
        outcome: 'pending',
        
        monitoringConditions: {
          targetHit: false,
          stopHit: false,
          trendReversal: false,
          timeBasedExit: false,
          manualExit: false
        },
        
        // Initialize tracking
        currentPrice: signalData.entryPrice,
        highestPrice: signalData.entryPrice,
        lowestPrice: signalData.entryPrice,
        peakGain: 0,
        maxLoss: 0,
        
        // Entry validation
        entryValid: true, // Imported signals are considered valid
        entryTime: signalData.timestamp,
        entryConfirmation: true
      };
      
      this.signals.set(professionalSignal.id, professionalSignal);
      console.log(`✅ Imported signal: ${professionalSignal.symbol} ${professionalSignal.timeframe} ${professionalSignal.signalText}`);
      
      return professionalSignal.id;
    } catch (error) {
      console.error('❌ Failed to import signal:', error);
      throw error;
    }
  }

  // Manual signal management
  closeSignalManually(signalId: string, outcome: 'won' | 'lost', reason: string = 'Manual Exit'): void {
    const signal = this.signals.get(signalId);
    if (signal && signal.status === 'active') {
      signal.monitoringConditions.manualExit = true;
      this.closeSignal(signal, outcome, reason);
    }
  }

  // Update signal levels (for fixing incorrect target/stop placements)
  updateSignalLevels(signalId: string, target: number, stopLoss: number): void {
    const signal = this.signals.get(signalId);
    if (signal) {
      signal.target = target;
      signal.stopLoss = stopLoss;
      
      // Update stored signal in localStorage as well
      this.updateSignalInHistory(signalId, { target, stopLoss });
      
      console.log(`🔧 Updated signal ${signalId} levels: Target ${target}, Stop ${stopLoss}`);
    }
  }

  // Update signal in localStorage history
  private updateSignalInHistory(signalId: string, updates: Partial<ProfessionalSignalEntry>): void {
    try {
      const existingHistory = JSON.parse(localStorage.getItem('professional_signal_history') || '[]');
      const updatedHistory = existingHistory.map((signal: ProfessionalSignalEntry) => 
        signal.id === signalId ? { ...signal, ...updates } : signal
      );
      localStorage.setItem('professional_signal_history', JSON.stringify(updatedHistory));
    } catch (error) {
      console.warn('Failed to update signal in history:', error);
    }
  }

  // Clear all signals
  clearAllSignals(): void {
    // Clear in-memory signals
    this.signals.clear();
    
    // Clear ALL localStorage signal history (both keys)
    try {
      // Clear Professional Signal Monitor history
      localStorage.removeItem('professional_signal_history');
      
      // Clear Chart History signals
      localStorage.removeItem('cryptoTradingSignals_history');
      
      console.log('🧹 All signals cleared successfully from both localStorage keys');
    } catch (error) {
      console.warn('Failed to clear signal history:', error);
    }
  }

  private saveSignalToHistory(signal: ProfessionalSignalEntry): void {
    try {
      const existingHistory = JSON.parse(localStorage.getItem('professional_signal_history') || '[]');
      const updatedHistory = [signal, ...existingHistory].slice(0, 5000); // Increased to 5000 signals
      localStorage.setItem('professional_signal_history', JSON.stringify(updatedHistory));
      console.log(`💾 Signal saved to history (Total: ${updatedHistory.length} signals)`);
    } catch (error) {
      console.warn('Failed to save signal to history:', error);
    }
  }

  private generateSignalId(): string {
    return `sig_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Validate signal calculations
  private validateSignalCalculations(): void {
    const allSignals = Array.from(this.signals.values());
    
    allSignals.forEach(signal => {
      // Validate R:R calculation
      const rewardDistance = Math.abs(signal.target - signal.entryPrice);
      const riskDistance = Math.abs(signal.entryPrice - signal.stopLoss);
      const calculatedRR = riskDistance > 0 ? rewardDistance / riskDistance : 0;
      const displayRR = signal.riskRewardRatio;
      
      if (Math.abs(calculatedRR - displayRR) > 0.01) { // Allow small rounding differences
        console.warn(`🔍 R:R Mismatch for ${signal.symbol}:`, {
          displayRR: displayRR.toFixed(2),
          calculatedRR: calculatedRR.toFixed(2),
          entry: signal.entryPrice,
          target: signal.target,
          stop: signal.stopLoss
        });
      }
      
      // Validate signal logic
      if (signal.signal === 1) { // BUY signal
        if (signal.target <= signal.entryPrice || signal.stopLoss >= signal.entryPrice) {
          console.error(`❌ Invalid BUY signal levels for ${signal.symbol}:`, {
            entry: signal.entryPrice,
            target: signal.target,
            stop: signal.stopLoss
          });
        }
      } else if (signal.signal === -1) { // SELL signal
        if (signal.target >= signal.entryPrice || signal.stopLoss <= signal.entryPrice) {
          console.error(`❌ Invalid SELL signal levels for ${signal.symbol}:`, {
            entry: signal.entryPrice,
            target: signal.target,
            stop: signal.stopLoss
          });
        }
      }
    });
  }

  // Cleanup
  destroy(): void {
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    
    // Close all price feeds
    this.priceFeeds.forEach(feed => feed.disconnect());
    this.priceFeeds.clear();
    
    // Clear all signals
    this.signals.clear();
  }
}

// Professional singleton instance
export const professionalSignalManager = new ProfessionalSignalManager();