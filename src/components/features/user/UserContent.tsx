"use client";

import React from "react";
import { UserData, UserViewMode } from "@/core/types/user.types";
import UserCard from "./UserCard";
import UserTable from "./UserTable";
import { Users } from "lucide-react";

interface UserContentProps {
  users: UserData[];
  viewMode: UserViewMode;
  onBlock?: (user: UserData) => void;
  onUnblock?: (user: UserData) => void;
  onViewDetails?: (user: UserData) => void;
}

export default function UserContent({
  users,
  viewMode,
  onBlock,
  onUnblock,
  onViewDetails,
}: UserContentProps) {
  if (users.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
        <Users size={64} className="mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          No Users Found
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          No users match your current filters. Try adjusting your search
          criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="user-content">
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onBlock={onBlock}
              onUnblock={onUnblock}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <UserTable
          users={users}
          onBlock={onBlock}
          onUnblock={onUnblock}
          onViewDetails={onViewDetails}
        />
      )}
    </div>
  );
}
