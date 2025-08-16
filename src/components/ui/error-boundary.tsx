"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";

interface ErrorBoundaryProps {
  error: Error | unknown;
  onRetry: () => void;
  title?: string;
  description?: string;
}

export default function ErrorBoundary({
  error,
  onRetry,
  title = "Something went wrong",
  description,
}: ErrorBoundaryProps) {
  const errorMessage =
    error instanceof Error ? error.message : "An unexpected error occurred";
  const displayDescription = description || errorMessage;

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full text-center">
        <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full w-fit mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {displayDescription}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={onRetry}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
        </div>
      </div>
    </div>
  );
}

export function useErrorHandler() {
  const handleError = (error: Error | unknown, onRetry?: () => void) => {
    if (error instanceof Error && error.message.includes("401")) {
      return null;
    }

    return {
      error,
      onRetry: onRetry || (() => window.location.reload()),
    };
  };

  return { handleError };
}
