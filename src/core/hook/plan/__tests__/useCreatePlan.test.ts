import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { ReactNode } from "react";
import { useCreatePlan } from "../useCreatePlan";
import * as plansApi from "@/core/services/api/plan/plans";
import { toast } from "sonner";
import { CreatePlanData, Plan } from "@/core/types/plan.type";

jest.mock("@/core/services/api/plan/plans");
const mockedPlansApi = plansApi as jest.Mocked<typeof plansApi>;

jest.mock("sonner", () => ({
  toast: {
    promise: jest.fn().mockImplementation((promise) => {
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

const mockPlanData: CreatePlanData = {
  title: "Test Plan",
  description: "Test plan description",
  features: ["Feature 1", "Feature 2"],
  duration: 30,
  price: 10,
  chatLimit: 100,
  vat: 2,
};

const mockCreatedPlan: Plan = {
  id: "1",
  ...mockPlanData,
  createdAt: "2024-01-01",
  updatedAt: "2024-01-01",
};

describe("useCreatePlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should create plan successfully", async () => {
    let resolveCreatePlan: (value: Plan) => void;
    const createPlanPromise = new Promise<Plan>((resolve) => {
      resolveCreatePlan = resolve;
    });
    mockedPlansApi.createPlan.mockReturnValue(createPlanPromise);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(false);

    const onSuccess = jest.fn();
    const onError = jest.fn();
    const onSettled = jest.fn();

    let promise: Promise<Plan>;
    act(() => {
      promise = result.current.mutate(mockPlanData, {
        onSuccess,
        onError,
        onSettled,
      });
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(true);
    });
    expect(mockedToast.promise).toHaveBeenCalled();

    act(() => {
      resolveCreatePlan!(mockCreatedPlan);
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    const resolvedValue = await promise!;
    expect(resolvedValue).toEqual(mockCreatedPlan);
    expect(mockedPlansApi.createPlan).toHaveBeenCalledWith(mockPlanData);
    expect(onSuccess).toHaveBeenCalledWith(mockCreatedPlan, mockPlanData);
    expect(onError).not.toHaveBeenCalled();
    expect(onSettled).toHaveBeenCalledWith(mockCreatedPlan, null, mockPlanData);
  });

  it("should handle API errors with message", async () => {
    const mockError = {
      response: {
        data: {
          message: "Plan creation failed",
        },
      },
    };
    mockedPlansApi.createPlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    const onSuccess = jest.fn();
    const onError = jest.fn();
    const onSettled = jest.fn();

    let caughtError: unknown;
    try {
      await result.current.mutate(mockPlanData, {
        onSuccess,
        onError,
        onSettled,
      });
    } catch (error) {
      caughtError = error;
    }

    expect(mockedToast.promise).toHaveBeenCalled();

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(caughtError).toEqual(mockError);
    expect(mockedPlansApi.createPlan).toHaveBeenCalledWith(mockPlanData);
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(mockError, mockPlanData);
    expect(onSettled).toHaveBeenCalledWith(undefined, mockError, mockPlanData);
  });

  it("should handle API errors without message", async () => {
    const mockError = new Error("Network error");
    mockedPlansApi.createPlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    const onSuccess = jest.fn();
    const onError = jest.fn();
    const onSettled = jest.fn();

    let caughtError: unknown;
    try {
      await result.current.mutate(mockPlanData, {
        onSuccess,
        onError,
        onSettled,
      });
    } catch (error) {
      caughtError = error;
    }

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(caughtError).toEqual(mockError);
    expect(onError).toHaveBeenCalledWith(mockError, mockPlanData);
    expect(onSettled).toHaveBeenCalledWith(undefined, mockError, mockPlanData);
  });

  it("should work without callbacks", async () => {
    mockedPlansApi.createPlan.mockResolvedValue(mockCreatedPlan);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockPlanData);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    const resolvedValue = await promise;
    expect(resolvedValue).toEqual(mockCreatedPlan);
    expect(mockedPlansApi.createPlan).toHaveBeenCalledWith(mockPlanData);
  });

  it("should invalidate queries on success", async () => {
    mockedPlansApi.createPlan.mockResolvedValue(mockCreatedPlan);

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

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: TestWrapper,
    });

    const promise = result.current.mutate(mockPlanData);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    await expect(promise).resolves.toEqual(mockCreatedPlan);
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({ queryKey: ["Plans"] });
  });

  it("should test toast error function with API error", async () => {
    const mockError = {
      response: {
        data: {
          message: "Custom error message",
        },
      },
    };

    mockedPlansApi.createPlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockPlanData);

    try {
      await promise;
    } catch {}

    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("Custom error message");
  });

  it("should test toast error function with unknown error", async () => {
    const mockError = new Error("Unknown error");

    mockedPlansApi.createPlan.mockRejectedValue(mockError);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: createWrapper(),
    });

    const promise = result.current.mutate(mockPlanData);

    try {
      await promise;
    } catch {}

    const toastCall = mockedToast.promise.mock.calls[0];
    const errorFunction = toastCall[1]?.error;

    expect(
      typeof errorFunction === "function" && errorFunction(mockError)
    ).toBe("An unknown error occurred during creation.");
  });
});
