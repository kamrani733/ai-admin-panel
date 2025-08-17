import { useReducer, useCallback } from "react";
import {
  usersPageReducer,
  initialUsersPageState,
} from "@/core/reducers/usersPageReducer";
import { UserFilters, UserViewMode } from "@/core/types/user.types";

export function useUsersPageState() {
  const [state, dispatch] = useReducer(usersPageReducer, initialUsersPageState);

  const setViewMode = useCallback((mode: UserViewMode) => {
    dispatch({ type: "SET_VIEW_MODE", payload: mode });
  }, []);

  const setFilters = useCallback((filters: UserFilters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  const updateFilter = useCallback((key: keyof UserFilters, value: string) => {
    dispatch({ type: "UPDATE_FILTER", payload: { key, value } });
  }, []);

  const setCurrentPage = useCallback((page: number) => {
    dispatch({ type: "SET_CURRENT_PAGE", payload: page });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: "RESET_FILTERS" });
  }, []);

  const resetPage = useCallback(() => {
    dispatch({ type: "RESET_PAGE" });
  }, []);

  return {
    state,
    actions: {
      setViewMode,
      setFilters,
      updateFilter,
      setCurrentPage,
      resetFilters,
      resetPage,
    },
  };
}
