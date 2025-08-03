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
import AdminDetailsModal from "@/components/features/admin/AdminDetailsModal";

export default function AdminPage() {
  const { data: admins, isLoading, error, refetch, isFetching } = useAdmins();
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [filters, setFilters] = useState<AdminFilters>({ search: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<AdminData | null>(null);
  const [adminToDelete, setAdminToDelete] = useState<AdminData | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const { filteredAdmins } = useMemo(() => {
    const adminsList = admins?.data || [];

    const filtered = adminsList.filter((admin: AdminData) => {
      const matchesSearch = admin.username
        .toLowerCase()
        .includes(filters.search.toLowerCase());
      return matchesSearch;
    });

    return {
      filteredAdmins: filtered,
    };
  }, [admins?.data, filters]);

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

  const handleViewDetails = (admin: AdminData) => {
    setSelectedAdmin(admin);
    setIsDetailsModalOpen(true);
  };

  const closeDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedAdmin(null);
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
            disabled={isFetching}
            className="flex items-center gap-2"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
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
          onViewDetails={handleViewDetails}
          onAddAdmin={handleAddAdmin}
        />
      </div>

      {/* Modals */}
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

      <AdminDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={closeDetailsModal}
        admin={selectedAdmin}
      />
    </div>
  );
}
