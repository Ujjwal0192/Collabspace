import React from "react";

export const SkeletonBlock = ({ className = "" }) => (
  <div className={`bg-slate-200 animate-pulse rounded ${className}`} />
);

export const SkeletonStatCards = () => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6 mt-5">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="p-4 rounded-xl border border-slate-100 bg-white">
        <SkeletonBlock className="h-3 w-20 mb-3" />
        <SkeletonBlock className="h-7 w-12" />
      </div>
    ))}
  </div>
);

export const SkeletonCharts = () => (
  <div className="grid grid-cols-2 gap-6 my-4">
    {[...Array(2)].map((_, i) => (
      <div key={i} className="p-4 rounded-xl border border-slate-100 bg-white">
        <SkeletonBlock className="h-4 w-32 mb-4" />
        <SkeletonBlock className="h-48 w-full rounded-lg" />
      </div>
    ))}
  </div>
);

export const SkeletonTaskList = ({ count = 5 }) => (
  <div className="space-y-2">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="p-3 rounded border border-slate-100 bg-white flex items-center justify-between gap-3">
        <div className="flex-1 space-y-2">
          <SkeletonBlock className="h-4 w-48" />
          <SkeletonBlock className="h-3 w-72" />
          <SkeletonBlock className="h-3 w-24" />
        </div>
        <div className="space-y-2 min-w-[120px]">
          <SkeletonBlock className="h-8 w-full rounded" />
          <SkeletonBlock className="h-6 w-full rounded" />
        </div>
      </div>
    ))}
  </div>
);

export const SkeletonTableRows = ({ count = 6 }) => (
  <div className="space-y-2 mt-2">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="flex items-center gap-4 p-3 border-b border-slate-100">
        <SkeletonBlock className="h-4 w-40 flex-1" />
        <SkeletonBlock className="h-4 w-16" />
        <SkeletonBlock className="h-4 w-20" />
        <SkeletonBlock className="h-4 w-24" />
        <SkeletonBlock className="h-6 w-20 rounded-full" />
      </div>
    ))}
  </div>
);
