import { UserFilters, UserViewMode } from "@/core/types/user.types";
import { USER_FILTER_OPTIONS } from "@/core/constants/user";

export interface UsersPageState {
  viewMode: UserViewMode;
  filters: UserFilters;
  currentPage: number;
}

export type UsersPageAction =
  | { type: "SET_VIEW_MODE"; payload: UserViewMode }
  | { type: "SET_FILTERS"; payload: UserFilters }
  | { type: "UPDATE_FILTER"; payload: { key: keyof UserFilters; value: string } }
  | { type: "SET_CURRENT_PAGE"; payload: number }
  | { type: "RESET_FILTERS" }
  | { type: "RESET_PAGE" };

export const initialUsersPageState: UsersPageState = {
  viewMode: "grid",
  filters: {
    search: "",
    accountVerified: USER_FILTER_OPTIONS.ACCOUNT_VERIFIED.ALL,
    isBlocked: USER_FILTER_OPTIONS.BLOCK_STATUS.ALL,
  },
  currentPage: 1,
};

export function usersPageReducer(
  state: UsersPageState,
  action: UsersPageAction
): UsersPageState {
  switch (action.type) {
    case "SET_VIEW_MODE":
      return {
        ...state,
        viewMode: action.payload,
      };

    case "SET_FILTERS":
      return {
        ...state,
        filters: action.payload,
        currentPage: 1, // Reset page when filters change
      };

    case "UPDATE_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value,
        },
        currentPage: 1, // Reset page when filter changes
      };

    case "SET_CURRENT_PAGE":
      return {
        ...state,
        currentPage: action.payload,
      };

    case "RESET_FILTERS":
      return {
        ...state,
        filters: initialUsersPageState.filters,
        currentPage: 1,
      };

    case "RESET_PAGE":
      return {
        ...state,
        currentPage: 1,
      };

    default:
      return state;
  }
}