import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { ReactNode } from "react";
import useGetAllPlans from "../useGetAllPlans";
import * as plansApi from "@/core/services/api/plan/plans";

jest.mock("@/core/services/api/plan/plans");
const mockedPlansApi = plansApi as jest.Mocked<typeof plansApi>;

jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn((key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "8";
      return null;
    }),
  }),
}));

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

describe("useGetAllPlans", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch plans successfully", async () => {
    const mockPlansData = {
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
          createdAt: "2024-01-01",
          updatedAt: "2024-01-01",
        },
      ],
      message: "Success",
      code: 200,
      total: 1,
    };

    mockedPlansApi.getPlans.mockResolvedValue(mockPlansData);

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.plans).toEqual(mockPlansData.data);
    expect(result.current.totalPlan).toBe(1);
    expect(result.current.isError).toBe(false);
    expect(mockedPlansApi.getPlans).toHaveBeenCalledWith({
      page: 1,
      perPage: 8,
    });
  });

  it("should handle API errors", async () => {
    const mockError = new Error("API Error");
    mockedPlansApi.getPlans.mockRejectedValue(mockError);

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBe(mockError);
    expect(result.current.plans).toEqual([]);
    expect(result.current.totalPlan).toBe(0);
    expect(result.current.isLoading).toBe(false);
  });

  it("should start in loading state", () => {
    mockedPlansApi.getPlans.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.plans).toEqual([]);
    expect(result.current.totalPlan).toBe(0);
    expect(result.current.error).toBe(null);
  });

  it("should return empty array when no data", async () => {
    const mockEmptyData = {
      success: true,
      data: [],
      message: "No plans found",
      code: 200,
      total: 0,
    };

    mockedPlansApi.getPlans.mockResolvedValue(mockEmptyData);

    const { result } = renderHook(() => useGetAllPlans(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.plans).toEqual([]);
    expect(result.current.totalPlan).toBe(0);
    expect(result.current.isError).toBe(false);
  });
});
