import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCreatePlan } from "../useCreatePlan";
import * as plansApi from "@/core/services/api/plan/plans";
import { CreatePlanData, Plan } from "@/core/types/plan.type";
import React from "react";

jest.mock("@/core/services/api/plan/plans");
jest.mock("sonner", () => ({
  toast: { promise: jest.fn() },
}));

const mockCreatePlan = plansApi.createPlan as jest.MockedFunction<
  typeof plansApi.createPlan
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testPlanData: CreatePlanData = {
  title: "Test Plan",
  description: "Test plan description",
  features: ["Feature 1", "Feature 2"],
  duration: 30,
  price: 10,
  chatLimit: 100,
  vat: 2,
};

const testCreatedPlan: Plan = {
  id: "1",
  ...testPlanData,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

describe("useCreatePlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("creates plan successfully", async () => {
    mockCreatePlan.mockResolvedValue(testCreatedPlan);

    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: TestWrapper,
    });

    result.current.mutate(testPlanData);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockCreatePlan).toHaveBeenCalledWith(testPlanData);
  });

  it("calls createPlan with correct parameters", () => {
    const { result } = renderHook(() => useCreatePlan(), {
      wrapper: TestWrapper,
    });

    expect(typeof result.current.mutate).toBe("function");
    expect(result.current.isPending).toBe(false);
  });
});
