import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { ReactNode } from "react";
import useGetPlan from "../useGetplan";
import * as plansApi from "@/core/services/api/plan/plans";

jest.mock("@/core/services/api/plan/plans");
const mockedPlansApi = plansApi as jest.Mocked<typeof plansApi>;

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function TestWrapper({ children }: { children: ReactNode }) {
    return React.createElement(
      QueryClientProvider,
      { client: queryClient },
      children
    );
  };
};

describe("useGetPlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch a plan by ID successfully", async () => {
    const mockPlan = {
      id: "1",
      title: "Premium Plan",
      description: "Premium plan description",
      features: ["Feature 1", "Feature 2", "Feature 3"],
      duration: 30,
      price: 25,
      chatLimit: 500,
      vat: 5,
      createdAt: "2024-01-01",
      updatedAt: "2024-01-01",
    };

    const mockResponse = {
      success: true,
      data: mockPlan,
      message: "Plan found",
      code: 200,
    };

    mockedPlansApi.getPlanById.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useGetPlan({ planId: "1" }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.plan).toEqual(mockPlan);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBe(null);
    expect(mockedPlansApi.getPlanById).toHaveBeenCalledWith("1");
  });

  it("should handle API errors", async () => {
    const mockError = new Error("Plan not found");
    mockedPlansApi.getPlanById.mockRejectedValue(mockError);

    const { result } = renderHook(
      () => useGetPlan({ planId: "non-existent-id" }),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(mockError);
    expect(result.current.plan).toBeUndefined();
    expect(result.current.isLoading).toBe(false);
    expect(mockedPlansApi.getPlanById).toHaveBeenCalledWith("non-existent-id");
  });

  it("should start in loading state", () => {
    mockedPlansApi.getPlanById.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useGetPlan({ planId: "1" }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.plan).toBeUndefined();
    expect(result.current.error).toBe(null);
  });

  it("should not fetch when ID is empty", () => {
    const { result } = renderHook(() => useGetPlan({ planId: "" }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(mockedPlansApi.getPlanById).not.toHaveBeenCalled();
    expect(result.current.plan).toBeUndefined();
  });

  it("should handle undefined planId gracefully", () => {
    const { result } = renderHook(
      () => useGetPlan({ planId: undefined as unknown as string }),
      {
        wrapper: createWrapper(),
      }
    );

    expect(result.current.isLoading).toBe(false);
    expect(mockedPlansApi.getPlanById).not.toHaveBeenCalled();
    expect(result.current.plan).toBeUndefined();
  });

  it("should not fetch when ID is only whitespace", () => {
    const { result } = renderHook(() => useGetPlan({ planId: "   " }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(mockedPlansApi.getPlanById).not.toHaveBeenCalled();
    expect(result.current.plan).toBeUndefined();
  });
});
