"use client";

import { useState } from "react";
import { Plus, Crown, DollarSign, Timer, Zap } from "lucide-react";
import Button from "@/components/ui/button";
import PlanCreateModal from "./plan-create-modal";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";

export default function PlanHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { totalPlan, isLoading } = useGetAllPlans();

  return (
    <>
      <div className="relative overflow-hidden">
        <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-green-500/5 dark:shadow-green-400/5">
          <div className="px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-full">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-green-800 to-emerald-800 dark:from-white dark:via-green-200 dark:to-emerald-200 bg-clip-text text-transparent">
                      Admin Plans
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
                      Create and manage subscription plans for your users
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 rounded-full">
                    <DollarSign className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">
                      {isLoading ? "Loading..." : `${totalPlan || 0} Plans`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-full">
                    <Timer className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      Subscription Management
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5" />}
                  onClick={() => setIsOpen(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all duration-200 px-8 py-3"
                >
                  Create New Plan
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PlanCreateModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        isEditing={false}
      />
    </>
  );
}