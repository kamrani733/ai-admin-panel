"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";

interface AdminErrorStateProps {
  onRetry: () => void;
}

export default function AdminErrorState({ onRetry }: AdminErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
        <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        Failed to load admins
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6 text-center">
        There was an error loading the admin data. Please try again.
      </p>
      <Button onClick={onRetry} className="flex items-center gap-2">
        <RefreshCw className="h-4 w-4" />
        Try Again
      </Button>
    </div>
  );
}