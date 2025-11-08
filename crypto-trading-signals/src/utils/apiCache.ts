/**
 * API Request Caching and Deduplication System
 * Optimizes data fetching with intelligent caching and request deduplication
 */

interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

interface PendingRequest {
  promise: Promise<any>;
  timestamp: number;
}

class APICache {
  private cache = new Map<string, CacheEntry>();
  private pendingRequests = new Map<string, PendingRequest>();
  private cacheStats = {
    hits: 0,
    misses: 0,
    evictions: 0,
    deduped: 0
  };

  // Cache TTL settings for different data types
  private readonly CACHE_TTL = {
    'price-data': 5000,      // 5 seconds for real-time price data
    'ohlcv-data': 10000,     // 10 seconds for OHLCV data
    'trading-signals': 30000, // 30 seconds for signal calculations
    'default': 15000          // 15 seconds default
  };

  // Maximum cache size to prevent memory issues
  private readonly MAX_CACHE_SIZE = 100;

  /**
   * Generate cache key for request
   */
  generateKey(endpoint: string, params: Record<string, any> = {}): string {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${JSON.stringify(params[key])}`)
      .join('&');
    return `${endpoint}?${sortedParams}`;
  }

  /**
   * Check if cache entry is still valid
   */
  private isValid(entry: CacheEntry): boolean {
    return Date.now() - entry.timestamp < entry.ttl;
  }

  /**
   * Clean up expired cache entries
   */
  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp >= entry.ttl) {
        this.cache.delete(key);
        this.cacheStats.evictions++;
      }
    }
  }

  /**
   * Enforce cache size limit
   */
  private enforceSizeLimit(): void {
    if (this.cache.size > this.MAX_CACHE_SIZE) {
      // Remove oldest entries first
      const entries = Array.from(this.cache.entries())
        .sort((a, b) => a[1].timestamp - b[1].timestamp);
      
      const toRemove = this.cache.size - this.MAX_CACHE_SIZE;
      for (let i = 0; i < toRemove; i++) {
        this.cache.delete(entries[i][0]);
      }
      this.cacheStats.evictions += toRemove;
    }
  }

  /**
   * Get cached data if available and valid
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (entry && this.isValid(entry)) {
      this.cacheStats.hits++;
      console.log(`🚀 CACHE HIT: ${key}`);
      return entry.data;
    }
    
    if (entry) {
      // Entry exists but expired
      this.cache.delete(key);
    }
    
    this.cacheStats.misses++;
    console.log(`📦 CACHE MISS: ${key}`);
    return null;
  }

  /**
   * Check if a request is already pending (deduplication)
   */
  isPending(key: string): Promise<any> | null {
    const pending = this.pendingRequests.get(key);
    if (pending && Date.now() - pending.timestamp < 30000) { // 30 second timeout
      this.cacheStats.deduped++;
      console.log(`🔄 REQUEST DEDUPLICATION: ${key}`);
      return pending.promise;
    }
    return null;
  }

  /**
   * Store request in pending map
   */
  setPending(key: string, promise: Promise<any>): void {
    this.pendingRequests.set(key, {
      promise,
      timestamp: Date.now()
    });

    // Clean up old pending requests
    const now = Date.now();
    for (const [pendingKey, request] of this.pendingRequests.entries()) {
      if (now - request.timestamp > 30000) {
        this.pendingRequests.delete(pendingKey);
      }
    }
  }

  /**
   * Mark request as completed
   */
  removePending(key: string): void {
    this.pendingRequests.delete(key);
  }

  /**
   * Set cached data
   */
  set(key: string, data: any, type: keyof typeof APICache.prototype.CACHE_TTL = 'default'): void {
    const ttl = this.CACHE_TTL[type] || this.CACHE_TTL.default;
    
    this.cleanup();
    this.enforceSizeLimit();
    
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    });
    
    console.log(`💾 CACHE SET: ${key} (${type}, ${ttl}ms TTL)`);
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      ...this.cacheStats,
      cacheSize: this.cache.size,
      pendingRequests: this.pendingRequests.size
    };
  }

  /**
   * Clear all cache and pending requests
   */
  clear(): void {
    this.cache.clear();
    this.pendingRequests.clear();
    console.log('🧹 API Cache cleared');
  }

  /**
   * Optimized fetch with caching and deduplication
   */
  async fetchWithCache<T>(
    key: string,
    fetchFn: () => Promise<T>,
    type: keyof typeof APICache.prototype.CACHE_TTL = 'default'
  ): Promise<T> {
    // Check cache first
    const cachedData = this.get<T>(key);
    if (cachedData !== null) {
      return cachedData;
    }

    // Check for pending requests (deduplication)
    const pendingRequest = this.isPending(key);
    if (pendingRequest) {
      return pendingRequest;
    }

    // Start new request
    const promise = fetchFn();
    this.setPending(key, promise);

    try {
      const data = await promise;
      this.set(key, data, type);
      return data;
    } finally {
      this.removePending(key);
    }
  }
}

// Export singleton instance
export const apiCache = new APICache();

/**
 * Rate limiter for API requests
 */
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private readonly maxRequests: number;
  private readonly timeWindow: number;

  constructor(maxRequests: number = 60, timeWindow: number = 60000) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow; // in milliseconds
  }

  canMakeRequest(endpoint: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(endpoint) || [];
    
    // Remove old requests outside the time window
    const recentRequests = requests.filter(time => now - time < this.timeWindow);
    
    if (recentRequests.length >= this.maxRequests) {
      console.log(`⏰ RATE LIMIT: Too many requests for ${endpoint}`);
      return false;
    }
    
    recentRequests.push(now);
    this.requests.set(endpoint, recentRequests);
    return true;
  }

  clear(endpoint?: string): void {
    if (endpoint) {
      this.requests.delete(endpoint);
    } else {
      this.requests.clear();
    }
  }
}

export const rateLimiter = new RateLimiter(60, 60000); // 60 requests per minute

/**
 * Smart polling manager
 */
class SmartPollingManager {
  private intervals = new Map<string, NodeJS.Timeout>();
  private listeners = new Map<string, Function[]>();

  /**
   * Start smart polling for an endpoint
   */
  startPolling(
    key: string,
    intervalMs: number,
    callback: () => Promise<void>,
    adaptivePolling: boolean = true
  ): void {
    // Clear existing interval
    this.stopPolling(key);

    const poll = async () => {
      try {
        await callback();
      } catch (error) {
        console.error(`❌ POLLING ERROR for ${key}:`, error);
      }
    };

    // Initial poll
    poll();

    // Set up interval
    const interval = setInterval(poll, intervalMs);
    this.intervals.set(key, interval);

    console.log(`🔄 START POLLING: ${key} every ${intervalMs}ms`);
  }

  /**
   * Stop polling for an endpoint
   */
  stopPolling(key: string): void {
    const interval = this.intervals.get(key);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(key);
      console.log(`⏹️ STOP POLLING: ${key}`);
    }
  }

  /**
   * Stop all polling
   */
  stopAll(): void {
    for (const [key] of this.intervals.entries()) {
      this.stopPolling(key);
    }
  }

  /**
   * Get polling status
   */
  getStatus() {
    return {
      activePolls: this.intervals.size,
      intervals: Array.from(this.intervals.keys())
    };
  }
}

export const smartPolling = new SmartPollingManager();
