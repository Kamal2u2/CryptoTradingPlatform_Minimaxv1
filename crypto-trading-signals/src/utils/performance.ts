/**
 * Performance Optimization Utilities
 * Provides caching, debouncing, and computation optimization
 */

// LRU Cache implementation for expensive calculations
class LRUCache<T> {
  private cache = new Map<string, T>();
  constructor(private maxSize: number = 100) {}

  get(key: string): T | undefined {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key: string, value: T): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

// Calculation cache for indicators and strategies
export const calculationCache = new LRUCache<any>(50);

// Debounce utility for API calls and calculations
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Throttle utility for high-frequency updates
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Memoized calculation wrapper
export function memoizedCalculation<T extends (...args: any[]) => any>(
  func: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T {
  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
    const cached = calculationCache.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const result = func(...args);
    calculationCache.set(key, result);
    return result;
  }) as T;
}

// Request deduplication
const pendingRequests = new Map<string, Promise<any>>();

export function dedupeRequest<T>(
  key: string,
  requestFn: () => Promise<T>
): Promise<T> {
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key)!;
  }

  const promise = requestFn().finally(() => {
    pendingRequests.delete(key);
  });

  pendingRequests.set(key, promise);
  return promise;
}

// API Response caching with TTL
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class APICache {
  private cache = new Map<string, CacheEntry<any>>();

  set<T>(key: string, data: T, ttlMs: number = 300000): void { // 5 min default TTL
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttlMs
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;
    
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }

  clear(): void {
    this.cache.clear();
  }
}

export const apiCache = new APICache();

// Performance monitoring
export class PerformanceMonitor {
  private static measurements = new Map<string, number[]>();

  static start(label: string): void {
    performance.mark(`${label}-start`);
  }

  static end(label: string): void {
    performance.mark(`${label}-end`);
    performance.measure(label, `${label}-start`, `${label}-end`);
    
    const measure = performance.getEntriesByName(label, 'measure')[0];
    if (measure) {
      const duration = measure.duration;
      const measurements = this.measurements.get(label) || [];
      measurements.push(duration);
      this.measurements.set(label, measurements);
      
      if (measurements.length % 10 === 0) {
        const avg = measurements.reduce((a, b) => a + b) / measurements.length;
        console.log(`📊 Performance [${label}]: avg ${avg.toFixed(2)}ms over ${measurements.length} samples`);
      }
    }
  }

  static getStats(label: string): { avg: number; min: number; max: number; count: number } | null {
    const measurements = this.measurements.get(label);
    if (!measurements || measurements.length === 0) return null;

    const avg = measurements.reduce((a, b) => a + b) / measurements.length;
    const min = Math.min(...measurements);
    const max = Math.max(...measurements);

    return { avg, min, max, count: measurements.length };
  }

  static clear(): void {
    this.measurements.clear();
    performance.clearMarks();
    performance.clearMeasures();
  }
}

// Generate cache key for trading calculations
export function generateCalculationCacheKey(
  symbol: string,
  timeframe: string,
  dataLength: number,
  hash: string = 'default'
): string {
  return `calc:${symbol}:${timeframe}:${dataLength}:${hash}`;
}

// Data size optimization
export function optimizeDataSize(data: any): any {
  if (Array.isArray(data)) {
    // For large arrays, keep only last N elements based on type
    const maxElements = data.length > 500 ? 500 : data.length;
    return data.slice(-maxElements);
  }
  
  if (typeof data === 'object' && data !== null) {
    const optimized: any = {};
    for (const [key, value] of Object.entries(data)) {
      if (key === 'timestamps') {
        // Keep all timestamps for accurate time series
        optimized[key] = value;
      } else if (Array.isArray(value) && value.length > 500) {
        // For numeric arrays, keep last 500 elements
        optimized[key] = value.slice(-500);
      } else {
        optimized[key] = value;
      }
    }
    return optimized;
  }
  
  return data;
}