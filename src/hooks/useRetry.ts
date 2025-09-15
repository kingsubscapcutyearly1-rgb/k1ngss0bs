// src/hooks/useRetry.ts

import { useState, useCallback } from 'react';

interface UseRetryOptions {
  maxRetries?: number;
  onRetry?: () => void;
  onError?: (error: Error, retryCount: number) => void;
}

interface UseRetryResult {
  retryCount: number;
  isRetrying: boolean;
  retry: () => void;
  reset: () => void;
}

export const useRetry = (options: UseRetryOptions = {}): UseRetryResult => {
  const { maxRetries = 3, onRetry, onError } = options;
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  const retry = useCallback(() => {
    if (retryCount >= maxRetries) {
      return;
    }

    const newRetryCount = retryCount + 1;
    setRetryCount(newRetryCount);
    setIsRetrying(true);

    if (onRetry) {
      try {
        onRetry();
      } catch (error) {
        if (onError && error instanceof Error) {
          onError(error, newRetryCount);
        }
        setIsRetrying(false);
      }
    } else {
      // If no onRetry function is provided, just reset the retrying state
      setIsRetrying(false);
    }
  }, [retryCount, maxRetries, onRetry, onError]);

  const reset = useCallback(() => {
    setRetryCount(0);
    setIsRetrying(false);
  }, []);

  return {
    retryCount,
    isRetrying,
    retry,
    reset,
  };
};