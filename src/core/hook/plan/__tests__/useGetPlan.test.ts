import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useGetPlan from "../useGetplan";
import * as plansApi from "@/core/services/api/plan/plans";
import React from "react";

jest.mock("@/core/services/api/plan/plans");

const mockGetPlanById = plansApi.getPlanById as jest.MockedFunction<
  typeof plansApi.getPlanById
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testPlan = {
  id: "1",
  title: "Premium Plan",
  description: "Premium plan description",
  features: ["Feature 1", "Feature 2", "Feature 3"],
  duration: 30,
  price: 25,
  chatLimit: 500,
  vat: 5,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

const testResponse = {
  success: true,
  data: testPlan,
  message: "Plan found",
  code: 200,
};

describe("useGetPlan", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches plan by ID successfully", async () => {
    mockGetPlanById.mockResolvedValue(testResponse);

    const { result } = renderHook(() => useGetPlan({ planId: "1" }), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.plan).toEqual(testPlan);
    expect(mockGetPlanById).toHaveBeenCalledWith("1");
  });

  it("returns correct initial state", () => {
    mockGetPlanById.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useGetPlan({ planId: "1" }), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.plan).toBeUndefined();
  });
});
