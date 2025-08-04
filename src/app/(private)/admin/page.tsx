"use client";

import React from "react";
import { Grid, List, Plus, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";
import AdminContent from "@/components/features/admin/AdminContent";
import AdminModal from "@/components/features/admin/AdminModal";
import AdminDetailsModal from "@/components/features/admin/AdminDetailsModal";
import AdminLoadingState from "@/components/features/admin/AdminLoadingState";
import AdminErrorState from "@/components/features/admin/AdminErrorState";
import DeleteAdminModal from "@/components/features/admin/DeleteAdminModal";
import { useAdminPage } from "@/core/hook/admin/useAdminPage";

export default function AdminPage() {
  const {
    // State
    viewMode,
    filters,
    isModalOpen,
    modalMode,
    isDeleteModalOpen,
    isDetailsModalOpen,
    selectedAdmin,
    adminToDelete,
    isSuperAdmin,
    isLoading,
    error,
    isFetching,
    filteredAdmins,
    
    // Actions
    handleRefresh,
    handleAddAdmin,
    closeModal,
    handleDeleteAdmin,
    closeDeleteModal,
    handleViewDetails,
    closeDetailsModal,
    setViewMode,
    setFilters,
  } = useAdminPage();

  if (!isSuperAdmin) {
    return null;
  }

  if (isLoading) {
    return <AdminLoadingState />;
  }

  if (error) {
    return <AdminErrorState onRetry={handleRefresh} />;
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
