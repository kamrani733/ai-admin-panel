import { useReducer, useMemo, useCallback } from "react";
import { toast } from "sonner";
import { useAdmins } from "./useAdmins";
import { useSuperAdminGuard } from "@/core/hook/auth/useSuperAdminGuard";
import { AdminData, AdminViewMode, AdminFilters } from "@/core/types/admin.types";

type AdminPageState = {
  viewMode: AdminViewMode;
  filters: AdminFilters;
  isModalOpen: boolean;
  modalMode: "create" | "edit";
  isDeleteModalOpen: boolean;
  isDetailsModalOpen: boolean;
  selectedAdmin: AdminData | null;
  adminToDelete: AdminData | null;
};

type AdminPageAction =
  | { type: "SET_VIEW_MODE"; payload: AdminViewMode }
  | { type: "SET_FILTERS"; payload: AdminFilters }
  | { type: "OPEN_CREATE_MODAL" }
  | { type: "OPEN_EDIT_MODAL"; payload: AdminData }
  | { type: "CLOSE_MODAL" }
  | { type: "OPEN_DELETE_MODAL"; payload: AdminData }
  | { type: "CLOSE_DELETE_MODAL" }
  | { type: "OPEN_DETAILS_MODAL"; payload: AdminData }
  | { type: "CLOSE_DETAILS_MODAL" };

const initialState: AdminPageState = {
  viewMode: "table",
  filters: { search: "" },
  isModalOpen: false,
  modalMode: "create",
  isDeleteModalOpen: false,
  isDetailsModalOpen: false,
  selectedAdmin: null,
  adminToDelete: null,
};

function adminPageReducer(state: AdminPageState, action: AdminPageAction): AdminPageState {
  switch (action.type) {
    case "SET_VIEW_MODE":
      return { ...state, viewMode: action.payload };
    
    case "SET_FILTERS":
      return { ...state, filters: action.payload };
    
    case "OPEN_CREATE_MODAL":
      return {
        ...state,
        isModalOpen: true,
        modalMode: "create",
        selectedAdmin: null,
      };
    
    case "OPEN_EDIT_MODAL":
      return {
        ...state,
        isModalOpen: true,
        modalMode: "edit",
        selectedAdmin: action.payload,
      };
    
    case "CLOSE_MODAL":
      return {
        ...state,
        isModalOpen: false,
        selectedAdmin: null,
      };
    
    case "OPEN_DELETE_MODAL":
      return {
        ...state,
        isDeleteModalOpen: true,
        adminToDelete: action.payload,
      };
    
    case "CLOSE_DELETE_MODAL":
      return {
        ...state,
        isDeleteModalOpen: false,
        adminToDelete: null,
      };
    
    case "OPEN_DETAILS_MODAL":
      return {
        ...state,
        isDetailsModalOpen: true,
        selectedAdmin: action.payload,
      };
    
    case "CLOSE_DETAILS_MODAL":
      return {
        ...state,
        isDetailsModalOpen: false,
        selectedAdmin: null,
      };
    
    default:
      return state;
  }
}

export function useAdminPage() {
  const [state, dispatch] = useReducer(adminPageReducer, initialState);
  const isSuperAdmin = useSuperAdminGuard();
  const { data: admins, isLoading, error, refetch, isFetching } = useAdmins();

  const filteredAdmins = useMemo(() => {
    const adminsList = admins?.data || [];
    return adminsList.filter((admin: AdminData) => {
      const matchesSearch = admin.username
        .toLowerCase()
        .includes(state.filters.search.toLowerCase());
      return matchesSearch;
    });
  }, [admins?.data, state.filters]);

  const handleRefresh = useCallback(() => {
    refetch();
    toast.success("Admins refreshed successfully!");
  }, [refetch]);

  const handleAddAdmin = useCallback(() => {
    dispatch({ type: "OPEN_CREATE_MODAL" });
  }, []);

  const closeModal = useCallback(() => {
    dispatch({ type: "CLOSE_MODAL" });
  }, []);

  const handleDeleteAdmin = useCallback((admin: AdminData) => {
    dispatch({ type: "OPEN_DELETE_MODAL", payload: admin });
  }, []);

  const closeDeleteModal = useCallback(() => {
    dispatch({ type: "CLOSE_DELETE_MODAL" });
  }, []);

  const handleViewDetails = useCallback((admin: AdminData) => {
    dispatch({ type: "OPEN_DETAILS_MODAL", payload: admin });
  }, []);

  const closeDetailsModal = useCallback(() => {
    dispatch({ type: "CLOSE_DETAILS_MODAL" });
  }, []);

  const setViewMode = useCallback((mode: AdminViewMode) => {
    dispatch({ type: "SET_VIEW_MODE", payload: mode });
  }, []);

  const setFilters = useCallback((filters: AdminFilters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  return {
    // State
    ...state,
    isSuperAdmin,
    admins,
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
  };
}