"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { plan } from "@/core/types/plan";
import useGetplan from "@/core/services/hook/plan/useGetPlan";
import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface planDetailsProps {
  planId: string;
}

export default function planDetails({ planId }: planDetailsProps) {
  const { plan, isLoading, isError, error } = useGetplan({ planId });
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Skeleton className="h-10 w-40" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-full max-w-md" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/plan" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">plan Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-red-50 text-red-600">
          Error loading plan: {error?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="space-y-6">
        <div className="flex items-center">
          <Link href="/plan" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="font-medium text-lg md:text-xl">plan Not Found</h1>
        </div>
        <div className="p-4 border rounded-md bg-amber-50 text-amber-600">
          plan not found. It may have been deleted or is unavailable.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/plan" className="mr-2">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-medium">{plan.title}</h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          onClick={() => router.push(`/plan/edit/${planId}`)}
        >
          <Pencil className="h-4 w-4" /> Edit plan
        </Button>
      </div>

      <div className="bg-white rounded-lg border p-6 shadow-sm">
        <div className="text-sm text-gray-500 mb-6">
          {/* <div>ID: {plan.id}</div> */}
          {plan.createdAt && (
            <div>Created: {new Date(plan.createdAt).toLocaleString()}</div>
          )}
          {plan.updatedAt && (
            <div>Last updated: {new Date(plan.updatedAt).toLocaleString()}</div>
          )}
        </div>
        <div className="prose max-w-none">
          <pre className="whitespace-pre-wrap bg-gray-50 p-4 rounded-md">
            {plan.text}
          </pre>
        </div>
      </div>
    </div>
  );
}
