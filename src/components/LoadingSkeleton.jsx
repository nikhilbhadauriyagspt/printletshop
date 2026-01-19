import React from 'react'

export const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-gray-200 rounded-md ${className}`} />
)

export const ProductCardSkeleton = () => (
  <div className="bg-white border border-gray-100 p-4 rounded-[2.5rem] flex flex-col h-full">
    <Skeleton className="aspect-square w-full rounded-[2rem] mb-4" />
    <div className="flex-1 px-2 pb-2 space-y-3">
      <div className="flex gap-2">
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-3/4" />
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
        <Skeleton className="h-8 w-20 rounded-full" />
        <Skeleton className="h-10 w-24 rounded-full" />
      </div>
    </div>
  </div>
)

export const CategorySkeleton = () => (
  <div className="flex flex-col items-center gap-4">
    <Skeleton className="w-24 h-24 rounded-full" />
    <Skeleton className="h-4 w-20" />
  </div>
)

export const PageLoading = () => (
  <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-white/80 backdrop-blur-md">
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-gray-100 rounded-full" />
        <div className="absolute inset-0 border-4 border-brand-orange rounded-full border-t-transparent animate-spin" />
      </div>
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 animate-pulse">Loading Experience</span>
    </div>
  </div>
)
