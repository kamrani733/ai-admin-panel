"use client";

import React, { useState, useMemo } from "react";
import { Plus, RefreshCw, Grid, List } from "lucide-react";
import Button from "@/components/ui/button";
import { useAdmins } from "@/core/hook/admin/useAdmins";
import { AdminData, ViewMode, AdminFilters } from "@/core/types/admin.types";
import { toast } from "sonner";
import AdminContent from "@/components/features/admin/AdminContent";
import AdminLoadingState from "@/components/features/admin/AdminLoadingState";
import AdminErrorState from "@/components/features/admin/AdminErrorState";
import AdminModal from "@/components/features/admin/AdminModal";
import DeleteAdminModal from "@/components/features/admin/DeleteAdminModal";

export default function AdminPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filters, setFilters] = useState<AdminFilters>({
    search: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedAdmin, setSelectedAdmin] = useState<AdminData | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState<AdminData | null>(null);

  const { data, isLoading, error, refetch, isRefetching } = useAdmins();

  const { filteredAdmins } = useMemo(() => {
    const admins = data?.data || [];

    const filtered = admins.filter((admin) => {
      const matchesSearch = admin.username
        .toLowerCase()
        .includes(filters.search.toLowerCase());
      return matchesSearch;
    });

    return {
      filteredAdmins: filtered,
    };
  }, [data?.data, filters]);

  const handleRefresh = () => {
    refetch();
    toast.success("Admins refreshed successfully!");
  };

  const handleAddAdmin = () => {
    setModalMode("create");
    setSelectedAdmin(null);
    setIsModalOpen(true);
  };

  const handleEditAdmin = (admin: AdminData) => {
    setModalMode("edit");
    setSelectedAdmin(admin);
    setIsModalOpen(true);
  };

  const handleDeleteAdmin = (admin: AdminData) => {
    setAdminToDelete(admin);
    setIsDeleteModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedAdmin(null);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setAdminToDelete(null);
  };

  if (isLoading) {
    return <AdminLoadingState />;
  }

  if (error) {
    return <AdminErrorState onRetry={refetch} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Admin Management
        </h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "primary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="p-2"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "primary" : "ghost"}
              size="sm"
              onClick={() => setViewMode("table")}
              className="p-2"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefetching}
            className="flex items-center gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Button onClick={handleAddAdmin} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Admin
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search admins..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full max-w-md px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>

        <AdminContent
          admins={filteredAdmins}
          viewMode={viewMode}
          onEdit={handleEditAdmin}
          onDelete={handleDeleteAdmin}
          onAddAdmin={handleAddAdmin}
        />
      </div>

      <AdminModal
        isOpen={isModalOpen}
        onClose={closeModal}
        mode={modalMode}
        admin={selectedAdmin}
      />

      <DeleteAdminModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        admin={adminToDelete}
      />
    </div>
  );
}
