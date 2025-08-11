import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useGetAllPlans from "../useGetAllPlans";
import * as plansApi from "@/core/services/api/plan/plans";
import React from "react";

jest.mock("@/core/services/api/plan/plans");
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn((key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "8";
      return null;
    }),
  }),
}));

const mockGetPlans = plansApi.getPlans as jest.MockedFunction<
  typeof plansApi.getPlans
>;

function TestWrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return React.createElement(QueryClientProvider, { client }, children);
}

const testPlansData = {
  success: true,
  data: [
    {
      id: "1",
      title: "Basic Plan",
      description: "Basic plan description",
      features: ["Feature 1", "Feature 2"],
      duration: 30,
      price: 10,
      chatLimit: 100,
      vat: 2,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    },
  ],
  message: "Success",
  code: 200,
  total: 1,
};

describe("useGetAllPlans", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches plans successfully", async () => {
    mockGetPlans.mockResolvedValue(testPlansData);

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: TestWrapper,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.plans).toEqual(testPlansData.data);
    expect(result.current.totalPlan).toBe(1);
    expect(mockGetPlans).toHaveBeenCalledWith({
      page: 1,
      perPage: 8,
    });
  });

  it("returns correct initial state", () => {
    mockGetPlans.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: TestWrapper,
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.plans).toEqual([]);
    expect(result.current.totalPlan).toBe(0);
  });
});
