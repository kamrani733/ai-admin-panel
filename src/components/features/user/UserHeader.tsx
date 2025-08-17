"use client";

import React from "react";
import { RefreshCw, Grid, List } from "lucide-react";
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
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Users Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Total: {totalUsers} users
          </p>
        </div>

        <div className="flex items-center gap-2">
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
      </div>
    </div>
  );
}
