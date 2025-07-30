"use client";

import * as React from "react";
import { DataTable } from "@/components/ui/data-table";
import { PromptsColumns } from "./columns";
import { useSearchParams, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPrompts from "@/core/hook/prompt/useGetAllPrompt";
import { useQueryClient } from "@tanstack/react-query";
import { getPrompts } from "@/core/services/api/prompt/prompt";
import { toast } from "sonner";
import { Prompt } from "@/core/types/prompt.type";
import {
  ChevronLeft,
  ChevronRight,
  FileX,
  AlertCircle,
  Database,
  Filter,
  RefreshCw,
} from "lucide-react";

export default function PromptTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;
  const { prompts, isLoading, totalPrompts, isError, error } =
    useGetAllPrompts();

  const queryClient = useQueryClient();

  const prefetchPage = async (nextPage: number) => {
    await queryClient.prefetchQuery({
      queryKey: ["Prompts", nextPage, perPage],
      queryFn: () => getPrompts({ page: nextPage, perPage }),
    });
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("page", nextPage.toString());
    router.push(`?${newParams.toString()}`);
  };

  const totalPages = totalPrompts ? Math.ceil(totalPrompts / perPage) : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Skeleton className="h-10 w-10 rounded-lg bg-gray-200 dark:bg-gray-700" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-32 bg-gray-200 dark:bg-gray-700" />
                <Skeleton className="h-4 w-48 bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
            <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>

        {/* Table Skeleton */}
        <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden animate-pulse">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-40 bg-gray-200 dark:bg-gray-700" />
            <div className="flex space-x-3">
              <Skeleton className="h-10 w-32 bg-gray-200 dark:bg-gray-700" />
              <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
          <div className="divide-y dark:divide-gray-700">
            {Array.from({ length: perPage }).map((_, index) => (
              <div
                key={index}
                className="p-6 flex items-center justify-between"
              >
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700" />
                  <Skeleton className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700" />
                </div>
                <Skeleton className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Skeleton */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 animate-pulse">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700" />
            <div className="flex items-center space-x-2">
              <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-700" />
              <Skeleton className="h-10 w-40 bg-gray-200 dark:bg-gray-700" />
              <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An error occurred while fetching prompts.";

    toast.error(errorMessage, {
      action: {
        label: "Log In",
        onClick: () => router.push("/login"),
      },
    });

    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full text-center">
          <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full w-fit mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Something went wrong
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {errorMessage}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </button>
            <button
              onClick={() => router.push("/login")}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!prompts || prompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full text-center">
          <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full w-fit mx-auto mb-4">
            <FileX className="w-8 h-8 text-gray-600 dark:text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No prompts found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            There are no matching prompts to display. Try adjusting your filters
            or create a new prompt.
          </p>
          <button
            onClick={() => router.push("/prompts/create")}
            className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full"
          >
            Create New Prompt
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Database className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Prompts Overview
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {totalPrompts
                  ? `${totalPrompts} total prompts`
                  : "Manage your prompts"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Filter className="w-4 h-4" />
            <span>
              Page {page} of {totalPages}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
        <DataTable columns={PromptsColumns} data={prompts as Prompt[]} />
      </div>

      {totalPrompts && totalPrompts > perPage && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {(page - 1) * perPage + 1} to{" "}
              {Math.min(page * perPage, totalPrompts)} of {totalPrompts} prompts
            </div>

            <div className="flex items-center space-x-2">
              <button
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  page === 1
                    ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-600 cursor-not-allowed"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
                onClick={() => prefetchPage(page - 1)}
                disabled={page === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </button>

              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNumber;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (page <= 3) {
                    pageNumber = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = page - 2 + i;
                  }

                  return (
                    <button
                      key={pageNumber}
                      className={`w-10 h-10 text-sm font-medium rounded-lg transition-colors ${
                        page === pageNumber
                          ? "bg-blue-600 text-white"
                          : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                      }`}
                      onClick={() => prefetchPage(pageNumber)}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              <button
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  page === totalPages
                    ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-600 cursor-not-allowed"
                    : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
                onClick={() => prefetchPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
