import React, { createContext, useContext, useState, ReactNode } from 'react';
import { reportError } from '@/services/errorReporting';

interface ErrorContextType {
  errors: Record<string, string>;
  setError: (key: string, message: string, error?: Error) => void;
  clearError: (key: string) => void;
  clearAllErrors: () => void;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export const ErrorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setError = (key: string, message: string, error?: Error) => {
    setErrors(prev => ({ ...prev, [key]: message }));
    
    // Report the error if provided
    if (error) {
      reportError(error);
    }
  };

  const clearError = (key: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[key];
      return newErrors;
    });
  };

  const clearAllErrors = () => {
    setErrors({});
  };

  return (
    <ErrorContext.Provider value={{ errors, setError, clearError, clearAllErrors }}>
      {children}
    </ErrorContext.Provider>
  );
};

export const useError = () => {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
};