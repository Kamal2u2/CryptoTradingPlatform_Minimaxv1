// Notification System - Audio Alerts and Browser Notifications

export interface AudioAlert {
  type: 'buy' | 'sell' | 'hold';
  frequency: number;
  duration: number;
  volume: number;
}

// Browser notification permission status
export type NotificationPermission = 'granted' | 'denied' | 'default';

// Request browser notification permission
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission === 'denied') {
    return 'denied';
  }

  // Request permission
  const permission = await Notification.requestPermission();
  return permission;
}

// Show browser notification
export function showBrowserNotification(
  title: string,
  message: string,
  icon?: string
): void {
  if (!('Notification' in window)) {
    console.warn('Browser notifications not supported');
    return;
  }

  if (Notification.permission === 'denied') {
    console.warn('Browser notifications denied by user');
    return;
  }

  if (Notification.permission === 'default') {
    console.warn('Browser notifications not requested yet');
    return;
  }

  try {
    console.log('🔔 Showing browser notification:', { title, message });
    
    const notification = new Notification(title, {
      body: message,
      icon: icon || '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'crypto-trading-signal',
      requireInteraction: true,
      silent: true // We'll handle audio separately
    });

    // Auto close after 10 seconds
    setTimeout(() => {
      notification.close();
    }, 10000);

    // Click handler
    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    console.log('✅ Browser notification displayed successfully');
  } catch (error) {
    console.warn('Failed to show browser notification:', error);
  }
}

// Audio alert system using Web Audio API
class AudioAlertSystem {
  private audioContext: AudioContext | null = null;
  private isInitialized = false;

  constructor() {
    this.initializeAudioContext();
  }

  private async initializeAudioContext(): Promise<void> {
    try {
      console.log('🔊 Initializing AudioContext for signal alerts...');
      // @ts-ignore - AudioContext may not be in all TypeScript contexts
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.isInitialized = true;
      
      // Resume context if suspended (required by some browsers)
      if (this.audioContext.state === 'suspended') {
        console.log('🔄 Resuming suspended AudioContext...');
        await this.audioContext.resume();
      }
      
      console.log('✅ AudioContext initialized and ready for alerts', {
        state: this.audioContext.state,
        sampleRate: this.audioContext.sampleRate
      });
    } catch (error) {
      console.warn('❌ Failed to initialize AudioContext:', error);
      this.audioContext = null;
    }
  }

  async playBuyAlert(): Promise<void> {
    await this.playTone(800, 0.3, 0.3); // Higher frequency for BUY
  }

  async playSellAlert(): Promise<void> {
    await this.playTone(400, 0.3, 0.3); // Lower frequency for SELL
  }

  async playHoldAlert(): Promise<void> {
    await this.playTone(600, 0.2, 0.2); // Middle frequency for HOLD
  }

  private async playTone(
    frequency: number, 
    duration: number, 
    volume: number
  ): Promise<void> {
    if (!this.audioContext || !this.isInitialized) {
      return;
    }

    try {
      // Resume context if suspended (required by some browsers)
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      // Configure oscillator
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

      // Configure gain (volume)
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

      // Connect nodes
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // Play sound
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Failed to play audio alert:', error);
    }
  }

  // Test function to verify audio is working
  async testAudio(): Promise<void> {
    console.log('Testing audio alert system...');
    await this.playBuyAlert();
    setTimeout(() => this.playSellAlert(), 500);
    setTimeout(() => this.playHoldAlert(), 1000);
  }

  // Public method to initialize audio context
  async initializeAudioForSignals(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeAudioContext();
    }
  }
}

// Create singleton instance
const audioAlertSystem = new AudioAlertSystem();

// Public functions for use in components
export async function playSignalAlert(
  signal: 'buy' | 'sell' | 'hold',
  soundEnabled: boolean = true
): Promise<void> {
  if (!soundEnabled) return;

  try {
    // Ensure audio context is ready
    if (!audioAlertSystem['isInitialized']) {
      console.log('🔊 Initializing audio context for signal alert...');
      await audioAlertSystem.initializeAudioForSignals();
    }
    
    switch (signal) {
      case 'buy':
        await audioAlertSystem.playBuyAlert();
        break;
      case 'sell':
        await audioAlertSystem.playSellAlert();
        break;
      case 'hold':
        await audioAlertSystem.playHoldAlert();
        break;
    }
    
    console.log(`🔊 Audio alert played: ${signal.toUpperCase()}`);
  } catch (error) {
    console.warn('Failed to play signal alert:', error);
  }
}

export async function testAudioAlerts(): Promise<void> {
  await audioAlertSystem.testAudio();
}

// Notification queue to prevent spam
class NotificationQueue {
  private queue: Array<{
    title: string;
    message: string;
    timestamp: number;
    signalType: 'buy' | 'sell';
  }> = [];
  private lastAlertTime = 0;
  private cooldownPeriod = 30000; // 30 seconds between alerts

  addToQueue(title: string, message: string, signalType: 'buy' | 'sell'): void {
    const now = Date.now();
    
    // Check cooldown
    if (now - this.lastAlertTime < this.cooldownPeriod) {
      console.log('Notification queued due to cooldown');
      this.queue.push({ title, message, timestamp: now, signalType });
      return;
    }

    // Show notification immediately
    this.processAlert(title, message, signalType);
    this.lastAlertTime = now;
  }

  private processAlert(title: string, message: string, signalType: 'buy' | 'sell'): void {
    showBrowserNotification(title, message);
    playSignalAlert(signalType, true);
  }

  // Process queued notifications when cooldown expires
  processQueue(): void {
    const now = Date.now();
    while (this.queue.length > 0 && now - this.lastAlertTime >= this.cooldownPeriod) {
      const alert = this.queue.shift()!;
      this.processAlert(alert.title, alert.message, alert.signalType);
      this.lastAlertTime = Date.now();
    }
  }
}

export const notificationQueue = new NotificationQueue();

// Auto-process queue periodically
setInterval(() => {
  notificationQueue.processQueue();
}, 5000); // Check every 5 seconds

// Signal confidence calculator for notifications
export function getSignalPriority(signal: any): 'high' | 'medium' | 'low' {
  const confidence = signal?.confidence || 0;
  
  if (confidence >= 80) return 'high';
  if (confidence >= 60) return 'medium';
  return 'low';
}

// Test function to manually trigger a notification for testing
export function testNotificationSystem(): void {
  console.log('🧪 Testing notification system...');
  
  const testSignal = {
    title: '🧪 TEST Signal - BTC/USDT',
    message: 'This is a test notification to verify the system is working',
    signalType: 'buy' as const
  };
  
  showBrowserNotification(testSignal.title, testSignal.message);
  playSignalAlert(testSignal.signalType, true);
  
  console.log('✅ Test notification and audio alert triggered');
}

// Format signal notification message
export function formatSignalNotification(
  symbol: string,
  signal: string,
  confidence: number,
  price: number
): { title: string; message: string } {
  const signalEmoji = signal === 'BUY' ? '🟢' : signal === 'SELL' ? '🔴' : '🟡';
  
  return {
    title: `${signalEmoji} ${signal} Signal - ${symbol}`,
    message: `${signal} signal detected with ${confidence.toFixed(1)}% confidence. Price: $${price.toFixed(2)}`
  };
}

// Hotkey handling
export class HotkeyManager {
  private keyHandlers: Map<string, () => void> = new Map();

  constructor() {
    document.addEventListener('keydown', this.handleKeyPress.bind(this));
  }

  registerHotkey(key: string, handler: () => void): void {
    this.keyHandlers.set(key.toLowerCase(), handler);
  }

  private handleKeyPress(event: KeyboardEvent): void {
    // Ignore if user is typing in an input field
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }

    const key = event.key.toLowerCase();
    const handler = this.keyHandlers.get(key);
    
    if (handler) {
      event.preventDefault();
      handler();
    }
  }

  cleanup(): void {
    document.removeEventListener('keydown', this.handleKeyPress.bind(this));
  }
}

// Create singleton hotkey manager
export const hotkeyManager = new HotkeyManager();
