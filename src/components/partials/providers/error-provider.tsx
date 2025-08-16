"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { toast } from "sonner";

interface ErrorContextType {
  handleError: (error: Error | unknown, customMessage?: string) => void;
  handleApiError: (error: Error | unknown, onRetry?: () => void) => void;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export function ErrorProvider({ children }: { children: ReactNode }) {
  const handleError = (error: Error | unknown, customMessage?: string) => {
    const message =
      customMessage ||
      (error instanceof Error ? error.message : "An unexpected error occurred");

    console.error("Application Error:", error);
    toast.error(message);
  };

  const handleApiError = (error: Error | unknown, onRetry?: () => void) => {
    if (
      error instanceof Error &&
      (error.message.includes("401") || error.message.includes("Unauthorized"))
    ) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "API request failed";

    if (onRetry) {
      toast.error(message, {
        action: {
          label: "Retry",
          onClick: onRetry,
        },
      });
    } else {
      toast.error(message);
    }
  };

  return (
    <ErrorContext.Provider value={{ handleError, handleApiError }}>
      {children}
    </ErrorContext.Provider>
  );
}

export function useError() {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error("useError must be used within an ErrorProvider");
  }
  return context;
}
