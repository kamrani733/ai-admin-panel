import React from "react";
import { render, screen } from "@testing-library/react";
import PromptTable from "../prompt-table";
import useGetAllPrompts from "@/core/hook/prompt/useGetAllPrompt";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

jest.mock("@/components/ui/data-table", () => ({
  DataTable: ({ data }: { data: Array<{ id: string; title: string }> }) => (
    <table role="table" data-testid="data-table">
      <thead>
        <tr><th>Title</th></tr>
      </thead>
      <tbody>
        {data?.map((row) => (
          <tr key={row.id}><td>{row.title}</td></tr>
        ))}
      </tbody>
    </table>
  ),
}));

jest.mock("../columns", () => ({
  __esModule: true,
  PromptsColumns: [] as unknown[],
}));

jest.mock("@/core/hook/prompt/useGetAllPrompt", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: jest.fn(),
}));
jest.mock("lucide-react", () => {
  const Icon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} />;
  return {
    ChevronLeft: Icon,
    ChevronRight: Icon,
    FileX: Icon,
    FileText: Icon,
    AlertCircle: Icon,
    RefreshCw: Icon,
  };
});

describe("PromptTable", () => {
  const useGetAllPromptsMock = useGetAllPrompts as unknown as jest.Mock;
  const useRouterMock = useRouter as unknown as jest.Mock;
  const useSearchParamsMock = useSearchParams as unknown as jest.Mock;
  const useQueryClientMock = useQueryClient as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    useSearchParamsMock.mockReturnValue(new URLSearchParams(""));
    useRouterMock.mockReturnValue({ push: jest.fn() });
    useQueryClientMock.mockReturnValue({ prefetchQuery: jest.fn() });

    const prompts = Array.from({ length: 8 }).map((_, i) => ({
      id: `p-${i + 1}`,
      title: `Prompt ${i + 1}`,
      description: `Desc ${i + 1}`,
      prompt: `Body ${i + 1}`,
      parameters: [],
      visible: true,
      createdAt: "2025-01-01T00:00:00Z",
      updatedAt: "2025-01-02T00:00:00Z",
    }));

    useGetAllPromptsMock.mockReturnValue({
      prompts,
      isLoading: false,
      isError: false,
      error: null,
      totalPrompts: 20,
    });
  });

  it("renders table and shows prompt rows", () => {
    render(<PromptTable />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Prompt 1")).toBeInTheDocument();
    expect(screen.getByText("Prompt 2")).toBeInTheDocument();
  });

  it("renders basic pagination controls when totalPrompts > perPage", () => {
    render(<PromptTable />);
    expect(screen.getByText("Previous")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
   expect(screen.getAllByRole("button", { name: "1" })[0]).toBeInTheDocument();
   expect(screen.getAllByRole("button", { name: "2" })[0]).toBeInTheDocument();
   expect(screen.getAllByRole("button", { name: "3" })[0]).toBeInTheDocument();
  });
});