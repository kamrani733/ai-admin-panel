"use client";

import React from "react";
import { RefreshCw, Grid, List,CircleUserRound,DollarSign,Timer,Plus  } from "lucide-react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { UserFilters, UserViewMode } from "@/core/types/user.types";
import { USER_FILTER_OPTIONS } from "@/core/constants/user";
import UserFilterSelect from "./components/UserFilterSelect";

interface UserHeaderProps {
  viewMode: UserViewMode;
  onViewModeChange: (mode: UserViewMode) => void;
  filters: UserFilters;
  onFiltersChange: (filters: UserFilters) => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  totalUsers?: number;
  onFilterUpdate?: (key: keyof UserFilters, value: string) => void;
}

export default function UserHeader({
  viewMode,
  onViewModeChange,
  filters,
  onFiltersChange,
  onRefresh,
  isRefreshing = false,
  totalUsers = 0,
  onFilterUpdate,
}: UserHeaderProps) {
  const handleFilterChange = (key: keyof UserFilters, value: string) => {
    if (onFilterUpdate) {
      onFilterUpdate(key, value);
    } else {
      onFiltersChange({ ...filters, [key]: value });
    }
  };

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden">
        <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-green-500/5 dark:shadow-green-400/5">
          <div className="px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-yellow-500 to-amber-600 p-3 rounded-full">
                      <CircleUserRound  className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-yellow-800 to-amber-800 dark:from-white dark:via-yellow-200 dark:to-amber-200 bg-clip-text text-transparent">
                      User Management
                    </h1>
                    <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
                     Manage and monitor users info
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-full">
                    <DollarSign className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                    <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
                      {isRefreshing ? "Loading..." : `${totalUsers || 0} users`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-emerald-900/20 rounded-full">
                    <Timer className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
                      Subscription Management
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {/* <Button
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5" />}
                  
                  className="bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-700 hover:to-amber-700 text-white shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-500/30 transition-all duration-200 px-8 py-3"
                >
                   Create New Admin
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </div> 

    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">  
        <div>
          <Input
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>

        <UserFilterSelect
          value={filters.accountVerified}
          onChange={(value) => handleFilterChange("accountVerified", value)}
          options={[
            {
              value: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL,
              label: "All Verification Status",
            },
            {
              value: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED,
              label: "Verified Only",
            },
            {
              value: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.UNVERIFIED,
              label: "Unverified Only",
            },
          ]}
        />

        <UserFilterSelect
          value={filters.isBlocked}
          onChange={(value) => handleFilterChange("isBlocked", value)}
          options={[
            { value: USER_FILTER_OPTIONS.BLOCK_STATUS.ALL, label: "All Users" },
            {
              value: USER_FILTER_OPTIONS.BLOCK_STATUS.ACTIVE,
              label: "Active Only",
            },
            {
              value: USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED,
              label: "Blocked Only",
            },
          ]}
        />
        <div className="flex items-center gap-2 justify-between md:justify-end">
          <Button
            variant="outline"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2"
            data-testid="refresh-button"
          >
            <RefreshCw
              size={16}
              className={isRefreshing ? "animate-spin" : ""}
            />
            Refresh
          </Button>

          <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "primary" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("grid")}
              className="px-3"
            >
              <Grid size={16} />
            </Button>
            <Button
              variant={viewMode === "table" ? "primary" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("table")}
              className="px-3"
            >
              <List size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
    </div>
    
  );
}
