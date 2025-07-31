"use client";

import React, { useState, useMemo } from "react";
import { toast } from "sonner";
import {
  useUsers,
  useBlockUser,
  useUnblockUser,
} from "@/core/hook/user/useUsers";
import { UserData, UserFilters, ViewMode } from "@/core/types/user.types";
import { USER_PAGINATION, USER_FILTER_OPTIONS } from "@/core/constants/user";
import UserHeader from "@/components/features/user/UserHeader";
import UserContent from "@/components/features/user/UserContent";
import UserLoadingState from "@/components/features/user/UserLoadingState";
import UserErrorState from "@/components/features/user/UserErrorState";
import UserPagination from "@/components/features/user/components/UserPagination";
import { useDebounce } from "@/lib/use-debounce";

export default function UsersPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filters, setFilters] = useState<UserFilters>({
    search: "",
    accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL,
    isBlocked: USER_FILTER_OPTIONS.BLOCK_STATUS.ALL,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(
    filters.search,
    USER_PAGINATION.DEBOUNCE_DELAY
  );

  const { data, isLoading, error, refetch, isRefetching } = useUsers({
    page: currentPage,
    limit: USER_PAGINATION.DEFAULT_PAGE_SIZE,
    search: debouncedSearch,
  });

  const blockUserMutation = useBlockUser();
  const unblockUserMutation = useUnblockUser();

  const { filteredUsers, totalUsers } = useMemo(() => {
    const users = data?.data?.items || [];

    const filtered = users.filter((user) => {
      if (
        filters.accountVerified !== USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL
      ) {
        const isVerified =
          filters.accountVerified ===
          USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.VERIFIED;
        if (user.accountVerified !== isVerified) return false;
      }

      if (filters.isBlocked !== USER_FILTER_OPTIONS.BLOCK_STATUS.ALL) {
        const isBlocked =
          filters.isBlocked === USER_FILTER_OPTIONS.BLOCK_STATUS.BLOCKED;
        if (user.isBlocked !== isBlocked) return false;
      }

      return true;
    });

    return {
      filteredUsers: filtered,
      totalUsers: data?.data?.meta?.totalItems || 0,
    };
  }, [data, filters]);

  const handleRefresh = () => {
    refetch();
    toast.success("Users refreshed successfully!");
  };

  const handleBlockUser = (user: UserData) => {
    blockUserMutation.mutate(user.id, {
      onSuccess: () => {
        user.isBlocked = true;
      },
    });
  };

  const handleUnblockUser = (user: UserData) => {
    unblockUserMutation.mutate(user.id, {
      onSuccess: () => {
        user.isBlocked = false;
      },
    });
  };

  const handleRetry = () => {
    refetch();
  };

  if (isLoading) {
    return <UserLoadingState />;
  }

  if (error) {
    return <UserErrorState error={error} onRetry={handleRetry} />;
  }

  return (
    <div className="space-y-6">
      <UserHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        filters={filters}
        onFiltersChange={setFilters}
        onRefresh={handleRefresh}
        isRefreshing={isRefetching}
        totalUsers={totalUsers}
      />

      <UserContent
        users={filteredUsers}
        viewMode={viewMode}
        onBlock={handleBlockUser}
        onUnblock={handleUnblockUser}
      />

      {data?.data?.meta && data.data.meta.totalPages > 1 && (
        <UserPagination
          currentPage={currentPage}
          totalPages={data.data.meta.totalPages}
          totalItems={data.data.meta.totalItems}
          itemsPerPage={USER_PAGINATION.DEFAULT_PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
