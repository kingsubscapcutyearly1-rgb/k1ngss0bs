// src/components/RetryExample.tsx

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRetry } from '@/hooks/useRetry';

interface Data {
  id: number;
  name: string;
}

const RetryExample: React.FC = () => {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { retryCount, isRetrying, retry, reset } = useRetry({
    maxRetries: 3,
    onRetry: () => {
      // This is where you would implement your actual retry logic
      fetchData();
    },
    onError: (error) => {
      console.error('Retry failed:', error);
    }
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate an API call that sometimes fails
      const shouldFail = Math.random() > 0.7;
      
      if (shouldFail) {
        throw new Error('Failed to fetch data');
      }
      
      // Simulate successful API call
      const result = await new Promise<Data>((resolve) => {
        setTimeout(() => {
          resolve({ id: 1, name: 'Sample Data' });
        }, 1000);
      });
      
      setData(result);
      reset(); // Reset retry count on success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="text-xl font-bold mb-4">Retry Example</h2>
      
      {data ? (
        <div>
          <p>Data loaded successfully:</p>
          <p>ID: {data.id}, Name: {data.name}</p>
        </div>
      ) : (
        <div>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              <p>{error}</p>
              <p className="text-sm mt-1">Retry attempts: {retryCount}</p>
            </div>
          )}
          
          <Button 
            onClick={fetchData} 
            disabled={loading || isRetrying}
            className="mr-2"
          >
            {loading || isRetrying ? 'Loading...' : 'Fetch Data'}
          </Button>
          
          {error && retryCount < 3 && (
            <Button 
              onClick={retry}
              variant="outline"
            >
              Retry
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default RetryExample;