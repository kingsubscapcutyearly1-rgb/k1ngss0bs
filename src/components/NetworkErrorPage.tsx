import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { WifiOff, Home, RefreshCw } from 'lucide-react';

const NetworkErrorPage: React.FC = () => {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/20">
          <WifiOff className="h-8 w-8 text-orange-600 dark:text-orange-400" />
        </div>
        
        <h1 className="text-2xl font-bold mb-2">Network Error</h1>
        <p className="text-muted-foreground mb-8">
          It seems you're offline or there's a network issue. Please check your connection and try again.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={handleRetry} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry Connection
          </Button>
          
          <Button variant="outline" asChild>
            <Link to="/" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NetworkErrorPage;