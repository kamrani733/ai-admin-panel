"use client";

import React from "react";
import { Eye, Shield, ShieldOff } from "lucide-react";
import Button from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserTableProps } from "@/core/types/user.types";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import UserAvatar from "./components/UserAvatar";
import UserStatusBadge from "./components/UserStatusBadge";
import SignupMethodText from "./components/SignupMethodText";

export default function UserTable({
  users,
  onBlock,
  onUnblock,
}: UserTableProps) {
  const router = useRouter();

  const handleViewDetails = (userId: string) => {
    router.push(`/users/${userId}`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Signup Method</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <UserAvatar
                    firstName={user.firstName}
                    email={user.email}
                    size="sm"
                  />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {user.firstName} {user.lastName}
                    </p>
                    {user.phone && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {user.phone}
                      </p>
                    )}
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <p className="text-sm text-gray-900 dark:text-white">
                  {user.email}
                </p>
              </TableCell>

              <TableCell>
                <UserStatusBadge
                  isVerified={user.accountVerified}
                  isBlocked={user.isBlocked}
                />
              </TableCell>

              <TableCell>
                <SignupMethodText method={user.signupMethod} />
              </TableCell>

              <TableCell>
                <p className="text-sm text-gray-900 dark:text-white">
                  {[user.city, user.country].filter(Boolean).join(", ") ||
                    "N/A"}
                </p>
              </TableCell>

              <TableCell>
                <p className="text-sm text-gray-900 dark:text-white">
                  {format(new Date(user.createdAt), "MMM dd, yyyy")}
                </p>
              </TableCell>

              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewDetails(user.id)}
                  >
                    <Eye size={16} />
                  </Button>

                  {user.isBlocked ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onUnblock?.(user)}
                      className="text-green-600 hover:text-green-700 border-green-300 hover:border-green-400"
                    >
                      <Shield size={16} />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onBlock?.(user)}
                      className="text-red-600 hover:text-red-700 border-red-300 hover:border-red-400"
                    >
                      <ShieldOff size={16} />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
