"use client";

import * as React from "react";
import { DataTable } from "@/components/ui/data-table";
import { PlansColumns } from "./columns";
import { useSearchParams, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";
import { useQueryClient } from "@tanstack/react-query";
import { getPlans } from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import { Plan } from "@/core/types/plan.type";
import {
  ChevronLeft,
  ChevronRight,
  FileX,
  Crown,
  AlertCircle,
  Database,
  Filter,
  RefreshCw,
} from "lucide-react";

export default function PlanTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;
  const { plans, isLoading, totalPlan, isError, error } = useGetAllPlans();

  const queryClient = useQueryClient();

  const prefetchPage = async (nextPage: number) => {
    await queryClient.prefetchQuery({
      queryKey: ["plans", nextPage, perPage],
      queryFn: () => getPlans({ page: nextPage, perPage }),
    });
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("page", nextPage.toString());
    router.push(`?${newParams.toString()}`);
  };

  const totalPages = totalPlan ? Math.ceil(totalPlan / perPage) : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-900/5 dark:shadow-black/10 overflow-hidden animate-pulse">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-xl bg-gray-200 dark:bg-gray-700" />
                <div className="space-y-2">
                  <Skeleton className="h-6 w-32 bg-gray-200 dark:bg-gray-700" />
                  <Skeleton className="h-4 w-48 bg-gray-200 dark:bg-gray-700" />
                </div>
              </div>
              <Skeleton className="h-10 w-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            </div>
            
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="p-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700/50 last:border-0"
                >
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700" />
                    <Skeleton className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700" />
                  </div>
                  <div className="flex space-x-2">
                    <Skeleton className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                    <Skeleton className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (isError) {
    const errorMessage =
      (error as Error)?.message ||
      "Authentication failed. Please log in again.";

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
              onClick={() => router.push("/auth/login")}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!plans || plans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl shadow-gray-900/10 dark:shadow-black/20 p-12 max-w-lg w-full text-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur opacity-25"></div>
            <div className="relative p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full w-fit mx-auto">
              <FileX className="w-10 h-10 text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-3">
            No plans found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            There are no subscription plans to display. Get started by creating your first plan to offer to your users.
          </p>
          <button
            onClick={() => router.push("/plans/create")}
            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-200 w-full"
          >
            <Crown className="w-5 h-5 mr-2" />
            Create Your First Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DataTable columns={PlansColumns} data={plans as Plan[]} />

      {totalPlan && totalPlan > perPage && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-900/5 dark:shadow-black/10">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium order-2 sm:order-1">
                Showing{" "}
                <span className="text-gray-900 dark:text-white font-semibold">
                  {(page - 1) * perPage + 1}
                </span>{" "}
                to{" "}
                <span className="text-gray-900 dark:text-white font-semibold">
                  {Math.min(page * perPage, totalPlan)}
                </span>{" "}
                of{" "}
                <span className="text-gray-900 dark:text-white font-semibold">
                  {totalPlan}
                </span>{" "}
                plans
              </div>

              <div className="flex items-center space-x-3 order-1 sm:order-2">
                <button
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-xl border transition-all duration-200 ${
                    page === 1
                      ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-600 cursor-not-allowed"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-600 hover:text-green-600 dark:hover:text-green-400 shadow-sm hover:shadow-md"
                  }`}
                  onClick={() => prefetchPage(page - 1)}
                  disabled={page === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-1.5" />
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
                        className={`w-10 h-10 text-sm font-medium rounded-xl transition-all duration-200 ${
                          page === pageNumber
                            ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/25"
                            : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-600 hover:text-green-600 dark:hover:text-green-400 shadow-sm hover:shadow-md"
                        }`}
                        onClick={() => prefetchPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                </div>

                <button
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-xl border transition-all duration-200 ${
                    page === totalPages
                      ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 border-gray-200 dark:border-gray-600 cursor-not-allowed"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-600 hover:text-green-600 dark:hover:text-green-400 shadow-sm hover:shadow-md"
                  }`}
                  onClick={() => prefetchPage(page + 1)}
                  disabled={page === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
