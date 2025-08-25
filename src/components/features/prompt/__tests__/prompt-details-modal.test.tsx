import React from "react";
import { render, screen } from "@testing-library/react";
import PromptDetailsModal from "../prompt-details-modal";
import useGetPrompt from "@/core/hook/prompt/useGetPrompt";

jest.mock("@/core/hook/prompt/useGetPrompt", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@/components/ui/dialog", () => {
  type WithChildren = { children?: React.ReactNode };
  type DialogProps = WithChildren & { open?: boolean; onOpenChange?: (open: boolean) => void };

  const Dialog = ({ children, open }: DialogProps) => (
    <div data-testid="dialog" data-open={String(Boolean(open))}>
      {children}
    </div>
  );

  const DialogContent = ({ children }: WithChildren) => (
    <div data-testid="dialog-content">{children}</div>
  );
  const DialogHeader = ({ children }: WithChildren) => (
    <div data-testid="dialog-header">{children}</div>
  );
  const DialogTitle = ({ children }: WithChildren) => (
    <h2 data-testid="dialog-title">{children}</h2>
  );
  const DialogDescription = ({ children }: WithChildren) => (
    <div data-testid="dialog-description">{children}</div>
  );

  return {
    __esModule: true,
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
  };
});

jest.mock("lucide-react", () => {
  type IconComp = React.FC<React.SVGProps<SVGSVGElement>>;
  const handler: ProxyHandler<Record<string, IconComp>> = {
    get: (_target, prop: string | symbol) => {
      const name = String(prop);
      const Icon: IconComp = (p) => <svg data-testid={`icon-${name}`} {...p} />;
      return Icon;
    },
  };
  return new Proxy<Record<string, IconComp>>({}, handler);
});

describe("PromptDetailsModal", () => {
  const onClose = jest.fn();
  it("prompt details on success", () => {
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