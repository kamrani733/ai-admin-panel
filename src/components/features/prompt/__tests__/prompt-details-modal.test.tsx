import React from "react";
import { render, screen } from "@testing-library/react";
import PromptDetailsModal from "../prompt-details-modal";
import useGetPrompt from "@/core/hook/prompt/useGetPrompt";

jest.mock("@/core/hook/prompt/useGetPrompt", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: any) => (
    <div data-testid="dialog" data-open={open}>
      {children}
    </div>
  ),
  DialogContent: ({ children }: any) => (
    <div data-testid="dialog-content">{children}</div>
  ),
  DialogHeader: ({ children }: any) => (
    <div data-testid="dialog-header">{children}</div>
  ),
  DialogTitle: ({ children }: any) => (
    <h2 data-testid="dialog-title">{children}</h2>
  ),
  DialogDescription: ({ children }: any) => (
    <div data-testid="dialog-description">{children}</div>
  ),
}));

jest.mock("lucide-react", () => {
  return new Proxy(
    {},
    {
      get: (_target, prop: string) => (p: any) =>
        <i data-testid={`icon-${prop}`} {...p} />,
    }
  );
});

describe("PromptDetailsModal (success only)", () => {
  const onClose = jest.fn();
  it("renders prompt details on success", () => {
    (useGetPrompt as jest.Mock).mockReturnValue({
      prompt: {
        id: "p-123",
        title: "My Prompt",
        description: "Sample description",
        prompt: "You are a helpful assistant.",
        parameters: [
          { name: "test1", type: 1, description: "desc1", required: false },
          { name: "test2", type: 2, description: "desc2", required: true },
        ],
        visible: true,
        createdAt: "2025-01-01T00:00:00Z",
        updatedAt: "2025-01-02T00:00:00Z",
      },
      isLoading: false,
      isError: false,
      error: null,
    });

    render(<PromptDetailsModal promptId="p-123" isOpen={true} onClose={onClose} />);

    expect(screen.getByTestId("dialog")).toHaveAttribute("data-open", "true");
    expect(screen.getByTestId("dialog-title")).toHaveTextContent("My Prompt");
    expect(screen.getByText("Sample description")).toBeInTheDocument();
    expect(screen.getByText("You are a helpful assistant.")).toBeInTheDocument();
    expect(screen.getByText("test1")).toBeInTheDocument();
    expect(screen.getByText("test2")).toBeInTheDocument();
    expect(screen.getByText("Optional")).toBeInTheDocument();
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
