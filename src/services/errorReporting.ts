// src/services/errorReporting.ts

interface ErrorReport {
  message: string;
  stack?: string;
  url: string;
  userAgent: string;
  timestamp: string;
  componentStack?: string;
}

/**
 * Report an error to the backend for debugging
 * @param error The error object
 * @param componentStack Optional component stack trace (for React errors)
 */
export const reportError = async (error: Error, componentStack?: string) => {
  try {
    // In a real implementation, you would send this to your backend
    // For now, we'll just log it to the console
    const errorReport: ErrorReport = {
      message: error.message,
      stack: error.stack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      componentStack
    };
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error reported:', errorReport);
    }
    
    // In production, you would send this to your backend
    // Example:
    // await fetch('/api/errors', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(errorReport),
    // });
    
  } catch (e) {
    // Silently fail to avoid infinite error loops
    console.error('Failed to report error:', e);
  }
};

/**
 * Report a network error
 * @param url The URL that failed
 * @param status The HTTP status code (if available)
 */
export const reportNetworkError = async (url: string, status?: number) => {
  try {
    const errorReport: ErrorReport = {
      message: `Network error${status ? ` (${status})` : ''} when fetching ${url}`,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    };
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Network error reported:', errorReport);
    }
    
    // In production, you would send this to your backend
    // await fetch('/api/errors', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(errorReport),
    // });
    
  } catch (e) {
    // Silently fail to avoid infinite error loops
    console.error('Failed to report network error:', e);
  }
};