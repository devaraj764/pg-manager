
import { captureError, trackEvent } from './monitoring';

/**
 * Enhanced Performance and Security Monitoring
 * This module extends the base monitoring capabilities for production readiness
 */

// Performance thresholds
const PERFORMANCE_THRESHOLDS = {
  pageLoad: 2000, // 2 seconds
  apiResponse: 1000, // 1 second
  renderTime: 100, // 100ms
};

// Performance metric tracking with thresholds
export const trackPerformanceMetric = (
  metricName: string,
  duration: number,
  context: Record<string, any> = {}
): void => {
  // Determine if this is a slow operation based on thresholds
  let isSlow = false;
  let threshold = 0;
  
  if (metricName.includes('page_load')) {
    threshold = PERFORMANCE_THRESHOLDS.pageLoad;
    isSlow = duration > threshold;
  } else if (metricName.includes('api_')) {
    threshold = PERFORMANCE_THRESHOLDS.apiResponse;
    isSlow = duration > threshold;
  } else if (metricName.includes('render_')) {
    threshold = PERFORMANCE_THRESHOLDS.renderTime;
    isSlow = duration > threshold;
  }
  
  // Track the metric
  trackEvent(metricName, {
    ...context,
    duration,
    timestamp: new Date().toISOString(),
    isSlow,
    threshold,
  });
  
  // Alert on slow operations
  if (isSlow) {
    console.warn(`[Performance Warning] ${metricName} took ${duration}ms (threshold: ${threshold}ms)`);
    
    // In production, this could send to a monitoring service or display user feedback
    if (process.env.NODE_ENV === 'production') {
      trackEvent('performance_warning', {
        metricName,
        duration,
        threshold,
        timestamp: new Date().toISOString(),
      });
    }
  }
};

// Resource loading performance tracker
export const trackResourceLoading = (): void => {
  if (typeof window === 'undefined' || !window.performance || !window.performance.getEntriesByType) {
    return;
  }
  
  // Get resource timing entries
  const resources = window.performance.getEntriesByType('resource');
  
  // Filter for slow loading resources (>500ms)
  const slowResources = resources.filter((resource: any) => {
    return resource.duration > 500;
  });
  
  if (slowResources.length > 0) {
    console.warn('[Performance] Detected slow resource loading:', 
      slowResources.map((r: any) => ({
        name: r.name.split('/').pop(),
        duration: Math.round(r.duration),
        type: r.initiatorType
      }))
    );
    
    // Track each slow resource
    slowResources.forEach((resource: any) => {
      trackEvent('slow_resource_load', {
        resourceUrl: resource.name,
        duration: resource.duration,
        resourceType: resource.initiatorType,
        timestamp: new Date().toISOString(),
      });
    });
  }
};

// Memory usage monitoring
export const monitorMemoryUsage = (): void => {
  if (typeof window === 'undefined' || !window.performance || !(window.performance as any).memory) {
    return;
  }
  
  const memoryInfo = (window.performance as any).memory;
  
  if (memoryInfo.usedJSHeapSize > memoryInfo.jsHeapSizeLimit * 0.8) {
    console.warn('[Memory Warning] High memory usage detected', {
      used: formatBytes(memoryInfo.usedJSHeapSize),
      total: formatBytes(memoryInfo.jsHeapSizeLimit),
      percentage: Math.round((memoryInfo.usedJSHeapSize / memoryInfo.jsHeapSizeLimit) * 100)
    });
    
    trackEvent('high_memory_usage', {
      usedBytes: memoryInfo.usedJSHeapSize,
      totalBytes: memoryInfo.jsHeapSizeLimit,
      timestamp: new Date().toISOString(),
    });
  }
};

// Format bytes to human readable format
function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Health check function
export const performHealthCheck = async (): Promise<{ 
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: Record<string, boolean>;
  timestamp: string;
}> => {
  const checks = {
    localStorage: false,
    sessionStorage: false,
    connectivity: false,
    apiAccess: false,
  };
  
  // Check localStorage
  try {
    localStorage.setItem('health_check', 'test');
    localStorage.removeItem('health_check');
    checks.localStorage = true;
  } catch (e) {
    captureError(e as Error, { context: 'health_check', check: 'localStorage' });
  }
  
  // Check sessionStorage
  try {
    sessionStorage.setItem('health_check', 'test');
    sessionStorage.removeItem('health_check');
    checks.sessionStorage = true;
  } catch (e) {
    captureError(e as Error, { context: 'health_check', check: 'sessionStorage' });
  }
  
  // Check internet connectivity
  try {
    const online = navigator.onLine;
    if (online) {
      checks.connectivity = true;
    }
  } catch (e) {
    captureError(e as Error, { context: 'health_check', check: 'connectivity' });
  }
  
  // Mock API access check (in production, this would be a real API endpoint)
  try {
    // Simulate API check
    await new Promise(resolve => setTimeout(resolve, 100));
    checks.apiAccess = true;
  } catch (e) {
    captureError(e as Error, { context: 'health_check', check: 'apiAccess' });
  }
  
  // Determine overall status
  const totalChecks = Object.keys(checks).length;
  const passedChecks = Object.values(checks).filter(Boolean).length;
  
  let status: 'healthy' | 'degraded' | 'unhealthy' = 'healthy';
  
  if (passedChecks === 0) {
    status = 'unhealthy';
  } else if (passedChecks < totalChecks) {
    status = 'degraded';
  }
  
  return {
    status,
    checks,
    timestamp: new Date().toISOString(),
  };
};

// Initialize enhanced monitoring
export const initializeEnhancedMonitoring = (): void => {
  // Run health check on startup
  performHealthCheck().then(health => {
    console.info('[Health Check]', health);
    
    // Track startup health
    trackEvent('application_startup', {
      health: health.status,
      checks: health.checks,
      timestamp: health.timestamp,
      environment: process.env.NODE_ENV || 'development',
    });
  });
  
  // Set up periodic monitoring
  setInterval(() => {
    trackResourceLoading();
    monitorMemoryUsage();
  }, 60000); // Run every minute
};
