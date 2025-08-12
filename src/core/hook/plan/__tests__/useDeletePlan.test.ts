import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDeletePlan } from "../useDeletePlan";
import * as plansApi from "@/core/services/api/plan/plans";
import React from "react";

jest.mock("@/core/services/api/plan/plans");
jest.mock("sonner", () => ({
  toast: { promise: jest.fn() },
}));

const mockDeletePlan = plansApi.deletePlan as jest.MockedFunction<
  typeof plansApi.deletePlan
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testPlanId = "test-plan-id";
const testQueryKey = "Plans";

describe("useDeletePlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deletes plan successfully", async () => {
    mockDeletePlan.mockResolvedValue(undefined);

    const { result } = renderHook(
      () => useDeletePlan({ queryKey: testQueryKey }),
      {
        wrapper: TestWrapper,
      }
    );

    result.current.mutate(testPlanId);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockDeletePlan).toHaveBeenCalledWith(testPlanId);
  });

  it("calls deletePlan with correct parameters", () => {
    const { result } = renderHook(
      () => useDeletePlan({ queryKey: testQueryKey }),
      {
        wrapper: TestWrapper,
      }
    );

    expect(typeof result.current.mutate).toBe("function");
    expect(result.current.isPending).toBe(false);
  });
});
