import { FC } from 'react';
import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
}

const Loader: FC<LoaderProps> = ({ 
  size = 'md', 
  message,
  className 
}) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };
  
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
      <div className="relative">
        {/* Bowl */}
        <div className={cn(
          'rounded-full border-4 border-[#F4A261]',
          sizes[size]
        )}>
          {/* Noodles animation */}
          <svg
            className={cn('animate-spin', sizes[size])}
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50,20 Q60,40 50,60 T50,80"
              stroke="#F4A261"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              className="opacity-75"
            />
            <path
              d="M40,25 Q30,45 40,65 T40,75"
              stroke="#E63946"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              className="opacity-60"
            />
            <path
              d="M60,25 Q70,45 60,65 T60,75"
              stroke="#2A9D8F"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              className="opacity-50"
            />
          </svg>
        </div>
        
        {/* Steam animation */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <div className="flex gap-1">
            <span className="inline-block w-1 h-3 bg-gray-300 rounded-full animate-pulse" />
            <span className="inline-block w-1 h-4 bg-gray-300 rounded-full animate-pulse delay-100" />
            <span className="inline-block w-1 h-3 bg-gray-300 rounded-full animate-pulse delay-200" />
          </div>
        </div>
      </div>
      
      {message && (
        <p className="text-sm text-gray-600 animate-pulse">{message}</p>
      )}
    </div>
  );
};

export default Loader;