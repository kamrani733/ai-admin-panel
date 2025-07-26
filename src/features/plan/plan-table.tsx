"use client";
import { DataTable } from "@/components/ui/data-table";
import React, { useEffect, useMemo } from "react";
import { planColumns, handleplanRowClick } from "./columns";
import { Skeleton } from "@/components/ui/skeleton";
import useGetAllPlan from "@/core/services/hook/plan/useGetAllPlan";
import { useRouter } from "next/navigation";
import { plan } from "@/core/types/plan";

interface PlanTableProps {
  searchTerm: string;
}

export default function PlanTable({ searchTerm }: PlanTableProps) {
  const { plans, totalplans, isLoading, isError, error } = useGetAllPlan();
  const router = useRouter();
  
  const filteredPlans = useMemo(() => {
    if (!searchTerm || !plans) return plans;
    
    const term = searchTerm.toLowerCase();
    return plans.filter((plan: plan) => 
      plan.title.toLowerCase().includes(term) || 
      plan.text.toLowerCase().includes(term)
    );
  }, [plans, searchTerm]);
  
  const displayCount = filteredPlans?.length || 0;
  const totalCount = plans?.length || 0;
 
  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading plans: {error?.message || "Unknown error"}
      </div>
    );
  }
  
  return (
    <div>
      {isLoading ? (
        <div className="flex flex-col gap-5 items-center">
          {[1, 1, 1, 1, 1, 1, 1, 1, 1].map((item, index) => (
            <div className="flex gap-4 w-full items-center" key={index}>
              <Skeleton className="h-12 w-12 rounded-full bg-gray-200" />
              <Skeleton className="h-10 w-full rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
      ) : Array.isArray(filteredPlans) && filteredPlans.length > 0 ? (
        <>
          {searchTerm && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {displayCount} of {totalCount} plans matching "{searchTerm}"
            </div>
          )}
          <DataTable 
            columns={planColumns} 
            data={filteredPlans} 
            onRowClick={(row) => handleplanRowClick(row.original, router)}
          />
        </>
      ) : (
        <div className="text-center mt-20">
          {searchTerm ? (
            <div>
              <h1 className="text-xl font-medium">No matching plans found</h1>
              <p className="text-muted-foreground mt-2">
                No plans match your search for "{searchTerm}"
              </p>
            </div>
          ) : (
            <h1 className="text-xl font-medium">No Plans Found</h1>
          )}
        </div>
      )}
    </div>
  );
}