import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useGetAllPrompts from "../useGetAllPrompt";
import { getPrompts } from "@/core/services/api/prompt/prompt";


//================fake data for simple test
jest.mock("@/core/services/api/prompt/prompt", () => ({
  getPrompts: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: (key: string) => {
      if (key === "page") return "1";
      if (key === "perPage") return "5";
      return null;
    },
  }),
}));
//================


const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, 
      },
    },
  });
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  (Wrapper as any).displayName = "QueryClientTestWrapper"; // فقط برای لاگ‌های خواناتر
  return Wrapper;
};


describe("useGetAllPrompts hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  //=========Loading
  it("returns loading state initially", async () => {
    (getPrompts as jest.Mock).mockResolvedValue({ data: [] });

    const { result } = renderHook(() => useGetAllPrompts(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });

  //==========Success
  it("returns prompts after fetch", async () => {
    (getPrompts as jest.Mock).mockResolvedValue({
      data: [{ id: 1, title: "Prompt 1" }],
    });

    const { result } = renderHook(() => useGetAllPrompts(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });


    expect(result.current.prompts).toHaveLength(1);
    expect(result.current.totalPrompts).toBe(1);
  });

  //=============Error
  it("handles error state", async () => {
    (getPrompts as jest.Mock).mockRejectedValue(new Error("API failed"));

    const { result } = renderHook(() => useGetAllPrompts(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBeInstanceOf(Error);
  });
});
