
import React from 'react';

const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-pulse">
      <div className="h-10 bg-slate-200 rounded-md w-1/3"></div>
      <div className="h-40 bg-slate-200 rounded-2xl w-full"></div>
      <div className="h-64 bg-slate-200 rounded-2xl w-full"></div>
      <div className="h-24 bg-indigo-200 rounded-2xl w-full"></div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-24 bg-slate-200 rounded-xl"></div>
        <div className="h-24 bg-slate-200 rounded-xl"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
