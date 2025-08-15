import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useUsers } from "@/core/hook/user/useUsers";
import * as userApi from "@/core/services/api/user/user-api";
import React from "react";

jest.mock("@/core/services/api/user/user-api");

const mockGetUsers = userApi.getUsers as jest.MockedFunction<
  typeof userApi.getUsers
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testUsersResponse = {
  success: true,
  data: {
    items: [
      {
        id: "u1",
        email: "user1@example.com",
        firstName: "User",
        lastName: "One",
        phone: null,
        country: null,
        city: null,
        postalCode: null,
        language: null,
        tradeMethod: null,
        timeframe: null,
        tradeLevel: null,
        taxId: null,
        signupMethod: 0,
        accountVerified: false,
        blocked: false,
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-01T00:00:00Z",
        activePlan: null,
        devices: [],
        isBlocked: false,
      },
    ],
    meta: {
      totalItems: 1,
      itemsPerPage: 10,
      totalPages: 1,
      currentPage: 1,
    },
  },
  message: "Success",
  code: 200,
};

describe("useUsers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches users successfully with params", async () => {
    mockGetUsers.mockResolvedValue(testUsersResponse);

    const params = { page: 1, limit: 10, search: "user" };

    const { result } = renderHook(() => useUsers(params), {
      wrapper: TestWrapper,
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.data).toEqual(testUsersResponse);
    expect(mockGetUsers).toHaveBeenCalledWith(params);
  });

  it("returns correct initial state", () => {
    mockGetUsers.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useUsers({ page: 1, limit: 10 }), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();
  });
});


