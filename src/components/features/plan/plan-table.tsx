"use client";

import * as React from "react";
import { DataTable } from "@/components/ui/data-table";
import { PlansColumns } from "./columns";
import { useSearchParams, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";
import { useQueryClient } from "@tanstack/react-query";
import { getPlans } from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";
import { toast } from "sonner";

export default function PlanTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 8;
  const { plans, isLoading, totalPlan, isError, error } = useGetAllPlans();

  // Prefetch for Pagination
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

  if (isError) {
    const errorMessage =
      (error as any)?.response?.data?.message ||
      "Authentication failed. Please log in again.";
    toast.error(errorMessage, {
      action: {
        label: "Log In",
        onClick: () => router.push("/login"), // Adjust to your login route
      },
    });
    return <div className="text-center mt-20 text-red-600">{errorMessage}</div>;
  }

  return (
    <div>
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {Array.from({ length: perPage }).map((_, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : plans ? (
        <>
          <DataTable columns={PlansColumns} data={plans} />
          {totalPlan && totalPlan > perPage && (
            <div className="mt-10 flex justify-center">
              <div className="flex gap-2 items-center">
                <button
                  className={`px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-black ${
                    page === 1 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  onClick={() => prefetchPage(page - 1)}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm">
                  Page {page} of {Math.ceil(totalPlan / perPage)}
                </span>
                <button
                  className={`px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-black ${
                    page === Math.ceil(totalPlan / perPage)
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  onClick={() => prefetchPage(page + 1)}
                  disabled={page === Math.ceil(totalPlan / perPage)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <h1 className="text-center mt-20">There are no matching plans</h1>
      )}
    </div>
  );
}
