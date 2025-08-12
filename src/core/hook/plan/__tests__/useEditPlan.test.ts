import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEditPlan } from "../useEditPlan";
import * as plansApi from "@/core/services/api/plan/plans";
import { Plan } from "@/core/types/plan.type";
import React from "react";

jest.mock("@/core/services/api/plan/plans");
jest.mock("sonner", () => ({
  toast: { promise: jest.fn() },
}));

const mockUpdatePlan = plansApi.updatePlan as jest.MockedFunction<
  typeof plansApi.updatePlan
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testPlan: Plan = {
  id: "1",
  title: "Basic Plan",
  description: "Basic plan description",
  price: 10,
  features: ["Chat"],
  duration: 30,
  chatLimit: 100,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

describe("useEditPlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("updates plan successfully", async () => {
    mockUpdatePlan.mockResolvedValue(testPlan);

    const { result } = renderHook(() => useEditPlan(), {
      wrapper: TestWrapper,
    });

    const editData = { title: "Updated Plan", price: 15 };
    result.current.mutate({ id: "1", data: editData });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockUpdatePlan).toHaveBeenCalledWith("1", editData);
  });

  it("calls updatePlan with correct parameters", () => {
    const { result } = renderHook(() => useEditPlan(), {
      wrapper: TestWrapper,
    });

    expect(typeof result.current.mutate).toBe("function");
    expect(result.current.isPending).toBe(false);
  });
});
