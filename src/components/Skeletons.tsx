import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

export const ProductCardSkeleton: React.FC = () => {
  return (
    <Card className="group h-full flex flex-col border bg-card text-card-foreground shadow-sm">
      <CardContent className="p-4 flex flex-col flex-1">
        {/* Image Area */}
        <div className="relative mb-4">
          <div className="aspect-[3/2] w-full rounded-md overflow-hidden bg-muted animate-pulse">
            <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>

        {/* Title */}
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2 animate-pulse"></div>
        
        {/* Category */}
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3 w-1/2 animate-pulse"></div>

        {/* Stock Status */}
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-3 w-1/3 animate-pulse"></div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16 animate-pulse"></div>
        </div>
        
        {/* Features */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
        </div>

        {/* Pricing */}
        <div className="mt-auto mb-4 rounded-lg p-3 border">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2 animate-pulse"></div>
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-2/3 animate-pulse"></div>
        </div>

        {/* Trust Badges */}
        <div className="flex items-center justify-between mb-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>
      </CardContent>
    </Card>
  );
};

export const ProductDetailSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Image skeleton */}
          <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
          
          {/* Info skeleton */}
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 animate-pulse"></div>
            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            
            {/* Plan selection skeleton */}
            <div className="space-y-3">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>
            
            {/* Duration selection skeleton */}
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            
            {/* Pricing skeleton */}
            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            
            {/* Action buttons skeleton */}
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};