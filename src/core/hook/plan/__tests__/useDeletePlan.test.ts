import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { ReactNode } from "react";
import { useDeletePlan } from "../useDeletePlan";
import * as plansApi from "@/core/services/api/plan/plans";
import { toast } from "sonner";

jest.mock("@/core/services/api/plan/plans");
const mockedPlansApi = plansApi as jest.Mocked<typeof plansApi>;

jest.mock("sonner", () => ({
  toast: {
    promise: jest.fn().mockImplementation((promise) => {
      promise.catch(() => {});
      return promise;
    }),
  },
}));
const mockedToast = toast as jest.Mocked<typeof toast>;

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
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

const mockPlanId = "test-plan-id";
const mockQueryKey = "Plans";

describe("useDeletePlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should delete plan successfully", async () => {
    mockedPlansApi.deletePlan.mockResolvedValue(undefined);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    expect(result.current.isPending).toBe(false);

    const promise = result.current.mutate(mockPlanId);

    expect(mockedToast.promise).toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(mockedPlansApi.deletePlan).toHaveBeenCalledWith(mockPlanId);
  });

  it("should handle API errors with Error instance", async () => {
    const mockError = new Error("Plan not found");
    mockedPlansApi.deletePlan.mockRejectedValue(mockError);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    let caughtError: unknown;
    const promise = result.current.mutate(mockPlanId).catch((error) => {
      caughtError = error;
      return error;
    });

    expect(mockedToast.promise).toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(caughtError).toEqual(mockError);
    expect(mockedPlansApi.deletePlan).toHaveBeenCalledWith(mockPlanId);
  });

  it("should handle API errors with unknown error", async () => {
    const mockError = { message: "Unknown error" };
    mockedPlansApi.deletePlan.mockRejectedValue(mockError);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    let caughtError: unknown;
    const promise = result.current.mutate(mockPlanId).catch((error) => {
      caughtError = error;
      return error;
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(caughtError).toEqual(mockError);
    expect(mockedPlansApi.deletePlan).toHaveBeenCalledWith(mockPlanId);
  });

  it("should invalidate queries on success", async () => {
    mockedPlansApi.deletePlan.mockResolvedValue(undefined);

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    const TestWrapper = ({ children }: { children: ReactNode }) => {
      return React.createElement(
        QueryClientProvider,
        { client: queryClient },
        children
      );
    };

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: TestWrapper,
      }
    );

    const promise = result.current.mutate(mockPlanId);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: [mockQueryKey],
    });
  });

  it("should test toast error function with Error instance", () => {
    const mockError = new Error("Test error message");

    mockedPlansApi.deletePlan.mockRejectedValue(mockError);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    result.current.mutate(mockPlanId);

    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("Delete failed: Test error message");
  });

  it("should test toast error function with unknown error", () => {
    const mockError = { someProperty: "value" };

    mockedPlansApi.deletePlan.mockRejectedValue(mockError);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    result.current.mutate(mockPlanId);

    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("Delete failed: Unknown error");
  });

  it("should work with different query keys", async () => {
    const customQueryKey = "CustomPlans";
    mockedPlansApi.deletePlan.mockResolvedValue(undefined);

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    const TestWrapper = ({ children }: { children: ReactNode }) => {
      return React.createElement(
        QueryClientProvider,
        { client: queryClient },
        children
      );
    };

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: customQueryKey }),
      {
        wrapper: TestWrapper,
      }
    );

    const promise = result.current.mutate(mockPlanId);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: [customQueryKey],
    });
    expect(mockedPlansApi.deletePlan).toHaveBeenCalledWith(mockPlanId);
  });

  it("should start in non-pending state", () => {
    const { result } = renderHook(
      () => useDeletePlan({ queryKey: mockQueryKey }),
      {
        wrapper: createWrapper(),
      }
    );

    expect(result.current.isPending).toBe(false);
    expect(typeof result.current.mutate).toBe("function");
  });
});
