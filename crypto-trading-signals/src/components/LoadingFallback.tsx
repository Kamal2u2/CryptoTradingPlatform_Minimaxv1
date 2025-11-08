import React from 'react';
import { Activity } from 'lucide-react';

interface LoadingFallbackProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

const LoadingFallback: React.FC<LoadingFallbackProps> = ({ 
  message = 'Loading...', 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className="flex items-center justify-center p-8 text-gray-400">
      <div className="flex flex-col items-center space-y-3">
        <Activity className={`${sizeClasses[size]} animate-spin`} />
        <p className={`${textSizeClasses[size]}`}>{message}</p>
      </div>
    </div>
  );
};

export default LoadingFallback;
