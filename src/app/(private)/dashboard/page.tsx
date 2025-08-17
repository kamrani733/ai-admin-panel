"use client";

import React from "react";
import {
  Crown,
  Sparkles,
  Wallet,
  BarChart3,
  TrendingUp,
  Plus,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/button";
import { useRouter } from "next/navigation";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";
import useGetAllPrompts from "@/core/hook/prompt/useGetAllPrompt";
import { useWallets } from "@/core/hook/useWallets";

export default function DashboardPage() {
  const router = useRouter();

  // Fetch real data from hooks
  const { totalPlan, isLoading: plansLoading } = useGetAllPlans();
  const { totalPrompts, isLoading: promptsLoading } = useGetAllPrompts();
  const { data: walletsData, isLoading: walletsLoading } = useWallets();

  // Calculate totals
  const totalWallets = walletsData?.data?.length || 0;

  const features = [
    {
      title: "Admin Plans",
      icon: Crown,
      gradient: "from-green-400 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50/50",
      btn:" from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-green-500/25 hover:shadow-green-500/30 ",
      darkBgGradient: "from-green-900/20 to-emerald-900/10",
      href: "/plans",
      stats: plansLoading ? "Loading..." : `${totalPlan} Plans`,
      count: totalPlan,
      isLoading: plansLoading,
    },
    {
      title: "Admin Prompts",
      icon: Sparkles,
      gradient: "from-blue-400 to-purple-500",
      bgGradient: "from-blue-50 to-purple-50/50",
      btn:" from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-blue-500/25 hover:shadow-purple-500/30 ",
      darkBgGradient: "from-blue-900/20 to-purple-900/10",
      href: "/prompts",
      stats: promptsLoading ? "Loading..." : `${totalPrompts} Prompts`,
      count: totalPrompts,
      isLoading: promptsLoading,
    },
    {
      title: "Admin Wallet",
      icon: Wallet,
      gradient: "from-orange-400 to-red-500",
      bgGradient: "from-orange-50 to-red-50/50",
      btn:" from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-orange-500/25 hover:shadow-red-500/30 ",
      darkBgGradient: "from-orange-900/20 to-red-900/10",
      href: "/wallet",
      stats: walletsLoading ? "Loading..." : `${totalWallets} Wallets`,
      count: totalWallets,
      isLoading: walletsLoading,
    },
  ];

  const quickStats = [
    {
      title: "Total Plans",
      value: plansLoading ? "..." : totalPlan.toString(),
      icon: Crown,
      change: "+2.1%",
      changeType: "increase",
      isLoading: plansLoading,
    },
    {
      title: "Total Prompts",
      value: promptsLoading ? "..." : totalPrompts.toString(),
      icon: Sparkles,
      change: "+5.4%",
      changeType: "increase",
      isLoading: promptsLoading,
    },
    {
      title: "Total Wallets",
      value: walletsLoading ? "..." : totalWallets.toString(),
      icon: Wallet,
      change: "+12.3%",
      changeType: "increase",
      isLoading: walletsLoading,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="relative overflow-hidden">
          <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-blue-500/5 dark:shadow-blue-400/5">
            <div className="px-8 py-12">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-blue-500 via-purple-600 to-emerald-600 p-4 rounded-full">
                      <BarChart3 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                    Welcome to Admin Dashboard
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
                    Manage your subscription plans, AI prompts, and
                    cryptocurrency wallets all in one place
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1  md:grid-cols-2  xl:grid-cols-3 gap-6">
          {quickStats.map((stat, index) => (
            <div key={index} className="relative">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl border border-white/20 dark:border-gray-700/20 shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <div className="mt-1">
                      {stat.isLoading ? (
                        <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      ) : (
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          {stat.value}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600 dark:text-green-400">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 p-3 rounded-lg">
                    <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="relative group">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${feature.bgGradient} dark:${feature.darkBgGradient} rounded-2xl opacity-50 group-hover:opacity-70 transition-opacity`}
              ></div>
              <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl p-8 group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-1">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-full blur opacity-75`}
                      ></div>
                      <div
                        className={`relative bg-gradient-to-r ${feature.gradient} p-3 rounded-full`}
                      >
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {feature.title}
                      </h3>
                      {feature.isLoading ? (
                        <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {feature.stats}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                      {/* className= "group-hover:bg-white/50 dark:group-hover:bg-gray-700/50" */}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(feature.href)}
                      className={`${feature.btn} bg-gradient-to-r text-white shadow-lg  hover:shadow-xl transition-all duration-200`}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create New
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push(feature.href)}
                      className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
