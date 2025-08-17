"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import useGetPrompt from "@/core/hook/prompt/useGetPrompt";
import {
  Calendar,
  FileText,
  Clock,
  Hash,
  Type,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
} from "lucide-react";

import { Parameter } from "@/core/types/prompt.type";

interface PromptDetailsModalProps {
  promptId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function PromptDetailsModal({
  promptId,
  isOpen,
  onClose,
}: PromptDetailsModalProps) {
  const { prompt, isLoading, isError, error } = useGetPrompt({ promptId });

  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>
              <Skeleton className="h-8 w-40" />
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Skeleton className="h-8 w-full max-w-md" />
            <Skeleton className="h-64 w-full" />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (isError || !prompt) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Prompt Not Found
            </DialogTitle>
            <DialogDescription>
              <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg mr-3">
                    <FileText className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium">Error loading prompt</p>
                    <p className="text-sm opacity-90">
                      {error instanceof Error
                        ? error.message
                        : "Prompt may have been deleted or is unavailable"}
                    </p>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              {prompt.title}
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-5">
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Hash className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Prompt ID
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {prompt.id}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Type className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Parameters
                  </p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {prompt.parameters?.length || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50">
              <div className="  flex-col sm:flex-row text-sm text-gray-500 dark:text-gray-400 space-y-2 sm:space-y-0 sm:space-x-6">
                {prompt.createdAt && (
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>
                      Created: {new Date(prompt.createdAt).toLocaleString()}
                    </span>
                  </div>
                )}
                {prompt.updatedAt && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>
                      Updated: {new Date(prompt.updatedAt).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Description
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {prompt.description || "No description available"}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Prompt Content
                </h3>
                <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {prompt.prompt || "No prompt content available"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Visibility
                </h3>
                <div className="flex items-center gap-2">
                  {prompt.visible ? (
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                      <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                        <Eye className="w-5 h-5" />
                      </div>
                      <span className="font-medium">Visible</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <EyeOff className="w-5 h-5" />
                      </div>
                      <span className="font-medium">Hidden</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Parameters
                </h3>
                {prompt.parameters && prompt.parameters.length > 0 ? (
                  <div className="space-y-3">
                    {prompt.parameters.map(
                      (param: Parameter, index: number) => (
                        <div
                          key={index}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800/50"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium text-gray-900 dark:text-white">
                                {param.name}
                              </h4>
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200">
                                Type: {param.type}
                              </span>
                            </div>
                            <div className="flex items-center">
                              {param.required ? (
                                <div className="flex items-center text-red-600 dark:text-red-400">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  <span className="text-xs font-medium">
                                    Required
                                  </span>
                                </div>
                              ) : (
                                <div className="flex items-center text-gray-500 dark:text-gray-400">
                                  <XCircle className="w-4 h-4 mr-1" />
                                  <span className="text-xs font-medium">
                                    Optional
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {param.description}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Type className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400 italic">
                      No parameters defined for this prompt
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
