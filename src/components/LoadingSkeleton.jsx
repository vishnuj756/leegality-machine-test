import React from 'react';

// Single product card shimmer
export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm p-4 flex flex-col justify-between h-[360px]">
      <div className="relative w-full h-44 rounded-lg bg-slate-200 shimmer mb-4"></div>
      <div className="flex-1 space-y-3">
        {/* Brand skeleton */}
        <div className="w-1/3 h-4 bg-slate-200 shimmer rounded-md"></div>
        {/* Title skeleton */}
        <div className="w-5/6 h-5 bg-slate-200 shimmer rounded-md"></div>
        {/* Rating skeleton */}
        <div className="w-1/2 h-4 bg-slate-200 shimmer rounded-md"></div>
      </div>
      {/* Price & action skeleton */}
      <div className="flex items-center justify-between mt-4">
        <div className="w-1/4 h-6 bg-slate-200 shimmer rounded-md"></div>
        <div className="w-1/3 h-8 bg-slate-200 shimmer rounded-lg"></div>
      </div>
    </div>
  );
};

// Grid of cards
export const GridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
};

// Sidebar filters skeleton
export const FiltersSkeleton = () => {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-6">
      <div className="h-6 w-1/2 bg-slate-200 shimmer rounded"></div>
      <hr className="border-slate-100" />
      <div className="space-y-3">
        <div className="h-5 w-3/4 bg-slate-200 shimmer rounded"></div>
        <div className="space-y-2 pl-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-4 w-5/6 bg-slate-200 shimmer rounded"></div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-5 w-3/4 bg-slate-200 shimmer rounded"></div>
        <div className="flex gap-2">
          <div className="h-9 w-1/2 bg-slate-200 shimmer rounded"></div>
          <div className="h-9 w-1/2 bg-slate-200 shimmer rounded"></div>
        </div>
      </div>
    </div>
  );
};

// Detail page skeleton
export const DetailSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden p-6 md:p-10 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side: Product Image Shimmer */}
        <div className="w-full aspect-square md:h-[450px] bg-slate-200 shimmer rounded-2xl"></div>
        
        {/* Right Side: Product Details Shimmer */}
        <div className="space-y-6">
          <div className="space-y-3">
            {/* Category/Brand Row */}
            <div className="flex gap-2">
              <div className="h-5 w-20 bg-slate-200 shimmer rounded-full"></div>
              <div className="h-5 w-24 bg-slate-200 shimmer rounded-full"></div>
            </div>
            {/* Title */}
            <div className="h-10 w-11/12 bg-slate-200 shimmer rounded-md"></div>
            <div className="h-6 w-1/3 bg-slate-200 shimmer rounded-md"></div>
          </div>
          
          <hr className="border-slate-100" />
          
          {/* Rating */}
          <div className="h-6 w-1/4 bg-slate-200 shimmer rounded-md"></div>
          
          {/* Price */}
          <div className="h-10 w-28 bg-slate-200 shimmer rounded-md"></div>
          
          {/* Description */}
          <div className="space-y-2">
            <div className="h-4 w-full bg-slate-200 shimmer rounded-md"></div>
            <div className="h-4 w-11/12 bg-slate-200 shimmer rounded-md"></div>
            <div className="h-4 w-4/5 bg-slate-200 shimmer rounded-md"></div>
          </div>
          
          <hr className="border-slate-100" />
          
          {/* Add to Cart mock button */}
          <div className="h-12 w-48 bg-slate-200 shimmer rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
