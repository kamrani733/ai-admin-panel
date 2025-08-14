"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";

interface UserErrorStateProps {
  error: Error | unknown;
  onRetry: () => void;
}

export default function UserErrorState({
  error,
  onRetry,
}: UserErrorStateProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center" data-testid="user-error-state">
      <AlertCircle size={64} className="mx-auto text-red-500 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Failed to Load Users
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        {error instanceof Error
          ? error.message ||
            "An error occurred while fetching users. Please try again."
          : "An unknown error occurred while fetching users. Please try again."}
      </p>
      <Button onClick={onRetry} className="flex items-center gap-2">
        <RefreshCw size={16} />
        Try Again
      </Button>
    </div>
  );
}
