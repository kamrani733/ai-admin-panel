"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  useUser,
  useBlockUser,
  useUnblockUser,
} from "@/core/hook/user/useUsers";
import UserDetailLoadingState from "@/components/features/user/UserDetailLoadingState";
import UserErrorState from "@/components/features/user/UserErrorState";
import UserDetailHeader from "@/components/features/user/UserDetailHeader";
import UserDetailCard from "@/components/features/user/UserDetailCard";
import UserDevicesCard from "@/components/features/user/UserDevicesCard";
import UserActivityCard from "@/components/features/user/UserActivityCard";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = params.id as string;

  const { data: userResponse, isLoading, error, refetch } = useUser(userId);
  const blockUserMutation = useBlockUser();
  const unblockUserMutation = useUnblockUser();

  const user = userResponse?.data;

  const handleRetry = () => {
    refetch();
  };

  const handleBlockUser = () => {
    if (!user) return;
    blockUserMutation.mutate(user.id);
  };

  const handleUnblockUser = () => {
    if (!user) return;
    unblockUserMutation.mutate(user.id);
  };

  const handleGoBack = () => {
    router.push("/users");
  };

  if (isLoading) {
    return <UserDetailLoadingState />;
  }

  if (error) {
    return <UserErrorState error={error} onRetry={handleRetry} />;
  }

  if (!user) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          User Not Found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          The user you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <button
          onClick={handleGoBack}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Users
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <UserDetailHeader
        user={user}
        onGoBack={handleGoBack}
        onBlock={handleBlockUser}
        onUnblock={handleUnblockUser}
        isBlocking={blockUserMutation.isPending}
        isUnblocking={unblockUserMutation.isPending}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <UserDetailCard user={user} />
          <UserActivityCard user={user} />
        </div>

        <div className="space-y-6">
          <UserDevicesCard user={user} />
        </div>
      </div>
    </div>
  );
}
