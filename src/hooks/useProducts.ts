import { useQuery } from '@tanstack/react-query';
import { products } from '@/data/products';
import { reportNetworkError } from '@/services/errorReporting';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      // Simulate API call - in real app this would fetch from your backend
      return new Promise((resolve) => {
        setTimeout(() => resolve(products), 100);
      });
    },
    // Cache the data for 5 minutes
    staleTime: 5 * 60 * 1000,
    // Keep the data in cache for 30 minutes
    cacheTime: 30 * 60 * 1000,
    // Retry failed requests up to 3 times
    retry: 3,
    // Retry failed requests with exponential backoff
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    // Report errors
    onError: (error) => {
      reportNetworkError('/api/products', undefined);
      console.error('Error fetching products:', error);
    }
  });
};