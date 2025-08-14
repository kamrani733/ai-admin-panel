import React from "react";
import { render, screen } from "@testing-library/react";
import UsersPage from "@/app/(private)/users/page";

jest.mock("@/core/hook/user/useUsers", () => ({
  useUsers: jest.fn(() => ({
    data: undefined,
    isLoading: true,
    error: null,
    refetch: jest.fn(),
    isRefetching: false,
  })),
  useBlockUser: jest.fn(() => ({ mutate: jest.fn() })),
  useUnblockUser: jest.fn(() => ({ mutate: jest.fn() })),
}));

jest.mock("@/core/hook/user/useUsersPageState", () => ({
  useUsersPageState: jest.fn(() => ({
    state: {
      viewMode: "grid",
      filters: { search: "", accountVerified: "ALL", isBlocked: "ALL" },
      currentPage: 1,
    },
    actions: {
      setViewMode: jest.fn(),
      setFilters: jest.fn(),
      setCurrentPage: jest.fn(),
    },
  })),
}));

describe("UsersPage", () => {
  it("renders loading state", () => {
    render(<UsersPage />);
    expect(screen.getByTestId("user-loading-state")).toBeInTheDocument();
  });
});


