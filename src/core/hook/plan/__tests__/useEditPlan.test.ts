import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEditPlan } from "../useEditPlan";
import * as plansApi from "@/core/services/api/plan/plans";
import { EditPlanParams, Plan } from "@/core/types/plan.type";
import React, { ReactNode } from "react";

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

import { toast } from "sonner";
const mockedToast = toast as jest.Mocked<typeof toast>;

const originalConsoleError = console.error;

describe("useEditPlan", () => {
  let queryClient: QueryClient;
  let mockedQueryClient: jest.Mocked<QueryClient>;

  const mockPlan: Plan = {
    id: "plan-1",
    title: "Updated Plan",
    description: "Updated description",
    price: 29.99,
    features: ["feature1", "feature2"],
    duration: 30,
    chatLimit: 100,
    vat: 0.2,
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2023-01-02T00:00:00Z",
  };

  const mockEditParams: EditPlanParams = {
    id: "plan-1",
    data: {
      title: "Updated Plan",
      description: "Updated description",
      price: 29.99,
    },
  };

  const createWrapper = () => {
    const Wrapper = ({ children }: { children: ReactNode }) =>
      React.createElement(
        QueryClientProvider,
        { client: queryClient },
        children
      );
    Wrapper.displayName = 'QueryClientWrapper';
    return Wrapper;
  };

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });
    mockedQueryClient = queryClient as jest.Mocked<QueryClient>;
    mockedQueryClient.invalidateQueries = jest.fn();

    jest.clearAllMocks();
    console.error = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
  });

  it("should start in non-pending state", () => {
    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(false);
    expect(typeof result.current.mutate).toBe("function");
  });

  it("should edit plan successfully", async () => {
    mockedPlansApi.updatePlan.mockResolvedValue(mockPlan);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockEditParams);

    expect(mockedToast.promise).toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    const resolvedPlan = await promise;
    expect(resolvedPlan).toEqual(mockPlan);
    expect(mockedPlansApi.updatePlan).toHaveBeenCalledWith(
      mockEditParams.id,
      mockEditParams.data
    );
    expect(mockedQueryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: ["Plans"],
    });
  });

  it("should handle API errors with Error instance", async () => {
    const mockError = new Error("Plan not found");
    mockedPlansApi.updatePlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    let caughtError: unknown;
    const promise = result.current.mutate(mockEditParams).catch((error) => {
      caughtError = error;
      return error;
    });

    expect(mockedToast.promise).toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(caughtError).toEqual(mockError);
    expect(mockedPlansApi.updatePlan).toHaveBeenCalledWith(
      mockEditParams.id,
      mockEditParams.data
    );
  });

  it("should handle API errors with unknown error", async () => {
    const mockError = { message: "Unknown error" };
    mockedPlansApi.updatePlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    let caughtError: unknown;
    const promise = result.current.mutate(mockEditParams).catch((error) => {
      caughtError = error;
      return error;
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(caughtError).toEqual(mockError);
    expect(mockedPlansApi.updatePlan).toHaveBeenCalledWith(
      mockEditParams.id,
      mockEditParams.data
    );
  });

  it("should invalidate queries on success", async () => {
    mockedPlansApi.updatePlan.mockResolvedValue(mockPlan);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockEditParams);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(mockedQueryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: ["Plans"],
    });
  });

  it("should work with callbacks", async () => {
    const onSuccess = jest.fn();
    const onError = jest.fn();
    const onSettled = jest.fn();

    mockedPlansApi.updatePlan.mockResolvedValue(mockPlan);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockEditParams, {
      onSuccess,
      onError,
      onSettled,
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(onSuccess).toHaveBeenCalledWith(mockPlan, mockEditParams);
    expect(onError).not.toHaveBeenCalled();
    expect(onSettled).toHaveBeenCalledWith(mockPlan, null, mockEditParams);
  });

  it("should work with error callbacks", async () => {
    const onSuccess = jest.fn();
    const onError = jest.fn();
    const onSettled = jest.fn();
    const mockError = new Error("Update failed");

    mockedPlansApi.updatePlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    let caughtError: unknown;
    const promise = result.current
      .mutate(mockEditParams, {
        onSuccess,
        onError,
        onSettled,
      })
      .catch((error) => {
        caughtError = error;
        return error;
      });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await promise;
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(mockError, mockEditParams);
    expect(onSettled).toHaveBeenCalledWith(
      undefined,
      mockError,
      mockEditParams
    );
    expect(caughtError).toEqual(mockError);
  });

  it("should test toast error function with Error instance", () => {
    const mockError = new Error("Test error message");

    mockedPlansApi.updatePlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    result.current.mutate(mockEditParams).catch(() => {});

    expect(mockedToast.promise).toHaveBeenCalled();
    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("Update failed: Test error message");
  });

  it("should test toast error function with unknown error", () => {
    const mockError = { someProperty: "value" };

    mockedPlansApi.updatePlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: createWrapper(),
    });

    result.current.mutate(mockEditParams).catch(() => {});

    expect(mockedToast.promise).toHaveBeenCalled();
    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("Update failed: Unknown error");
  });
});
