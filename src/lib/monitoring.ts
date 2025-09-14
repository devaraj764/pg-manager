/**
 * Performance and Error Monitoring Utilities
 * This module provides functions for monitoring application performance
 * and tracking errors. In a production environment, these functions
 * would integrate with services like Sentry, DataDog, or custom
 * backend monitoring systems.
 */

// Capture and process errors
export const captureError = (error: Error, context: Record<string, any> = {}): void => {
  // In production, this would send to Sentry or similar service
  console.error('[ErrorMonitoring]', error, context);
  
  // Track in localStorage for debugging purposes
  const storedErrors = JSON.parse(localStorage.getItem('pg_error_log') || '[]');
  storedErrors.push({
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 20 errors to avoid excessive storage use
  if (storedErrors.length > 20) {
    storedErrors.shift();
  }
  
  localStorage.setItem('pg_error_log', JSON.stringify(storedErrors));
};

// Track page performance
export const trackPagePerformance = (pageName: string): void => {
  if (window.performance) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const domReadyTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;
    
    console.info(`[Performance] Page '${pageName}' loaded in ${pageLoadTime}ms, DOM ready in ${domReadyTime}ms`);
    
    // In production, this would send metrics to a monitoring service
    trackEvent('page_performance', {
      pageName,
      pageLoadTime,
      domReadyTime,
      timestamp: new Date().toISOString()
    });
  }
};

// Custom navigation timing for single-page app route changes
let routeChangeStartTime: number | null = null;

export const startRouteChangeTimer = (): void => {
  routeChangeStartTime = performance.now();
};

export const endRouteChangeTimer = (routeName: string): void => {
  if (routeChangeStartTime === null) return;
  
  const duration = performance.now() - routeChangeStartTime;
  console.info(`[Performance] Route '${routeName}' changed in ${duration.toFixed(2)}ms`);
  
  // In production, this would send metrics to a monitoring service
  trackEvent('route_change_performance', {
    routeName,
    duration,
    timestamp: new Date().toISOString()
  });
  
  routeChangeStartTime = null;
};

// Track user interactions and events
export const trackEvent = (
  eventName: string, 
  properties: Record<string, any> = {}
): void => {
  // In production, this would send to Mixpanel, GA, or similar
  console.info(`[Analytics] Event: ${eventName}`, properties);
  
  // Store recent events in localStorage for debugging
  const storedEvents = JSON.parse(localStorage.getItem('pg_event_log') || '[]');
  storedEvents.push({
    event: eventName,
    properties,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 50 events
  if (storedEvents.length > 50) {
    storedEvents.shift();
  }
  
  localStorage.setItem('pg_event_log', JSON.stringify(storedEvents));
};

// Measure component render performance
export class ComponentTimer {
  private startTime: number;
  private componentName: string;
  
  constructor(componentName: string) {
    this.startTime = performance.now();
    this.componentName = componentName;
  }
  
  end(): void {
    const duration = performance.now() - this.startTime;
    if (duration > 50) { // Only log slow renders (> 50ms)
      console.warn(`[Performance] Slow render: ${this.componentName} took ${duration.toFixed(2)}ms`);
      
      // In production, this would send to monitoring service
      trackEvent('slow_component_render', {
        component: this.componentName,
        duration,
        timestamp: new Date().toISOString()
      });
    }
  }
}

// Global error boundary utility
export const setupGlobalErrorHandler = (): void => {
  window.onerror = (message, source, lineno, colno, error) => {
    captureError(error || new Error(String(message)), {
      source,
      lineno,
      colno
    });
    return false; // Let the default handler run as well
  };
  
  window.addEventListener('unhandledrejection', (event) => {
    captureError(
      event.reason instanceof Error ? event.reason : new Error(String(event.reason)),
      { type: 'unhandledrejection' }
    );
  });
};

// Initialize monitoring
export const initializeMonitoring = (): void => {
  setupGlobalErrorHandler();
  
  // Log initial page load
  window.addEventListener('load', () => {
    trackPagePerformance(window.location.pathname);
  });
  
  console.info('[Monitoring] Performance and error tracking initialized');
};
