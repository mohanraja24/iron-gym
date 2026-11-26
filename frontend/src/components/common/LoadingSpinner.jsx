import React from 'react';

const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div 
        className={`${sizeClasses[size] || sizeClasses.md} border-accent border-t-transparent rounded-full animate-spin`}
      />
      {text && (
        <p className="text-xs font-heading uppercase tracking-widest text-iron-muted">
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;

