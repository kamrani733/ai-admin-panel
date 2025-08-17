"use client";

import React from "react";
import { Grid, List, Plus, RefreshCw, ShieldUser,DollarSign,Timer  } from "lucide-react";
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
       <div className="relative overflow-hidden">
        <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-green-500/5 dark:shadow-green-400/5">
          <div className="px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-sky-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-cyan-500 to-sky-600 p-3 rounded-full">
                      <ShieldUser className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-cyan-800 to-sky-800 dark:from-white dark:via-cyan-200 dark:to-sky-200 bg-clip-text text-transparent">
                      Admin Management
                    </h1>
                    <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
                     Manage and monitor Admins info
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-cyan-50 dark:bg-cyan-900/20 rounded-full">
                    <DollarSign className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                      {isFetching ? "Loading..." : `${filteredAdmins?.length || 0} admins`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-sky-50 dark:bg-emerald-900/20 rounded-full">
                    <Timer className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span className="text-sm font-medium text-sky-700 dark:text-sky-300">
                      Subscription Management
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5" />}
                  onClick={handleAddAdmin}
                  className="bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-700 hover:to-sky-700 text-white shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-200 px-8 py-3"
                >
                   Create New Admin
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div> 
      {/* <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Admin Management
        </h1>
        <div className="flex items-center gap-3">
         
          <Button onClick={handleAddAdmin} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Admin
          </Button>
        </div>
      </div> */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center lg:items-start justify-between">
          <div className="flex-1  w-full md:w-100 lg:w-fit">
            <input
              type="text"
              placeholder="Search admins..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full lg:max-w-md px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div className="flex items-center gap-2 justify-between w-full md:w-100 lg:w-fit">
            <div className="flex items-center ">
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
            </div>

            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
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
          </div>
        </div>
      </div>
      <AdminContent
          admins={filteredAdmins}
          viewMode={viewMode}
          onDelete={handleDeleteAdmin}
          onViewDetails={handleViewDetails}
          onAddAdmin={handleAddAdmin}
        />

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
