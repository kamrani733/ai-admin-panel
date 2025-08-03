"use client";

import React from "react";
import { Edit, Trash2, User, Calendar, Eye } from "lucide-react";
import Button from "@/components/ui/button";
import { AdminData } from "@/core/types/admin.types";
import { format } from "date-fns";

interface AdminCardProps {
  admin: AdminData;
  onEdit?: (admin: AdminData) => void;
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
}

export default function AdminCard({ admin, onEdit, onDelete, onViewDetails }: AdminCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {admin.username}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Admin User
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails?.(admin)}
            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(admin)}
            className="p-2"
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(admin)}
            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>Created: {format(new Date(admin.createdAt), "MMM dd, yyyy")}</span>
        </div>
      </div>
    </div>
  );
}