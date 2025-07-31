"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import Button from "@/components/ui/button";
import useGetPlan from "@/core/hook/plan/useGetplan";
import {
  ArrowLeft,
  Pencil,
  Calendar,
  DollarSign,
  MessageSquare,
  Percent,
  Clock,
  FileText,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface PlanDetailsModalProps {
  planId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function PlanDetailsModal({
  planId,
  isOpen,
  onClose,
}: PlanDetailsModalProps) {
  const { plan, isLoading, isError, error } = useGetPlan({ planId });
  const router = useRouter();

  const handleEditClick = () => {
    router.push(`/plans/edit/${planId}`);
    onClose();
  };

  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[600px]">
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

  if (isError || !plan) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Plan Not Found
            </DialogTitle>
            <DialogDescription>
              <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg mr-3">
                    <FileText className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium">Error loading plan</p>
                    <p className="text-sm opacity-90">
                      {error?.message ||
                        "Plan may have been deleted or is unavailable"}
                    </p>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <DialogClose>
              <Button variant="ghost" icon={<ArrowLeft className="h-4 w-4" />}>
                Close
              </Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="space-y-6 mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Price
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    ${plan.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Duration
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {plan.duration} days
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Chat Limit
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {plan.chatLimit}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                  <Percent className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    VAT
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {plan.vat}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50">
              <div className=" text-sm text-gray-500 dark:text-gray-400 space-y-2 sm:space-y-0 sm:space-x-6">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  <span>Plan ID: {plan.id}</span>
                </div>
                {plan.createdAt && (
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>
                      Created: {new Date(plan.createdAt).toLocaleString()}
                    </span>
                  </div>
                )}
                {plan.updatedAt && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>
                      Updated: {new Date(plan.updatedAt).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Description
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {plan.description || "No description available"}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Features
                </h3>
                {plan.features && plan.features.length > 0 ? (
                  <ul className="space-y-2">
                    {plan.features.map((feature: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start text-gray-700 dark:text-gray-300"
                      >
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 italic">
                    No features listed
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
