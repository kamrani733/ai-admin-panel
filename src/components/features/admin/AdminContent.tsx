"use client";

import { Plus } from "lucide-react";
import Button from "@/components/ui/button";
import AdminCard from "./AdminCard";
import AdminTable from "./AdminTable";
import { AdminData, ViewMode } from "@/core/types/admin.types";

interface AdminContentProps {
  admins: AdminData[];
  viewMode: ViewMode;
  onEdit?: (admin: AdminData) => void;
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
  onAddAdmin?: () => void;
}

export default function AdminContent({
  admins,
  viewMode,
  onEdit,
  onDelete,
  onViewDetails,
  onAddAdmin,
}: AdminContentProps) {
  if (admins.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
          <Plus className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No admins found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Get started by adding your first admin.
        </p>
        <Button onClick={onAddAdmin} className="inline-flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Admin
        </Button>
      </div>
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {admins.map((admin) => (
          <AdminCard
            key={admin.id}
            admin={admin}
            onEdit={onEdit}
            onDelete={onDelete}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    );
  }

  return (
    <AdminTable
      admins={admins}
      onEdit={onEdit}
      onDelete={onDelete}
      onViewDetails={onViewDetails}
    />
  );
}
