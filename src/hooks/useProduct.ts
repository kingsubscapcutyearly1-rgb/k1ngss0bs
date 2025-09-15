import { useQuery } from '@tanstack/react-query';
import { products, Product } from '@/data/products';
import { reportNetworkError } from '@/services/errorReporting';

export const useProduct = (id: string | undefined) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      if (!id) {
        throw new Error('Product ID is required');
      }
      
      // Simulate API call - in real app this would fetch from your backend
      return new Promise<Product>((resolve, reject) => {
        setTimeout(() => {
          const product = products.find(p => p.id === id);
          if (product) {
            resolve(product);
          } else {
            const error = new Error('Product not found');
            reject(error);
          }
        }, 100);
      });
    },
    // Cache the data for 10 minutes
    staleTime: 10 * 60 * 1000,
    // Keep the data in cache for 1 hour
    cacheTime: 60 * 60 * 1000,
    // Only fetch if we have an ID
    enabled: !!id,
    // Retry failed requests up to 2 times
    retry: 2,
    // Retry failed requests with exponential backoff
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    // Report errors
    onError: (error) => {
      reportNetworkError(`/api/products/${id}`, undefined);
      console.error('Error fetching product:', error);
    }
  });
};