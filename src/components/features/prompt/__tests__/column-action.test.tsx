import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react"; // 🆕 within
import ColumnAction from "../column-action";
import { Row } from "@tanstack/react-table";
import type { Prompt } from "@/core/types/prompt.type";

jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: { children?: React.ReactNode; open?: boolean }) => (
    <div data-testid="confirm-dialog" data-open={String(!!open)}>
      {open ? children : null}
    </div>
  ),
  DialogContent: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children?: React.ReactNode }) => <h2>{children}</h2>,
  DialogDescription: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  DialogFooter: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock("@/components/ui/dropdown-menu", () => ({
  DropdownMenu: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  DropdownMenuTrigger: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  DropdownMenuContent: ({ children }: { children?: React.ReactNode }) => (
    <div data-testid="dropdown">{children}</div>
  ),
  DropdownMenuItem: ({
    children,
    onSelect,
    className,
  }: { children?: React.ReactNode; onSelect?: () => void; className?: string }) => (
    <button type="button" onClick={() => onSelect?.()} className={className}>
      {children}
    </button>
  ),
  DropdownMenuSeparator: () => <hr />,
}));

jest.mock("@/components/ui/button", () => ({
  __esModule: true,
  default: ({
    children,
    ...props
  }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }) => (
    <button {...props}>{children}</button>
  ),
}));

jest.mock("lucide-react", () => ({
  MoreHorizontal: () => <span data-testid="icon-more" />,
}));

jest.mock("../prompt-details-modal", () => ({
  __esModule: true,
  default: ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? <div data-testid="details-modal" /> : null,
}));
jest.mock("../prompt-create-modal", () => ({
  __esModule: true,
  default: ({ isOpen }: { isOpen: boolean }) =>
    isOpen ? <div data-testid="create-modal" /> : null,
}));

const mutateMock = jest.fn();
jest.mock("@/core/hook/prompt/useDeletePrompt", () => ({
  useDeletePrompt: () => ({ mutate: mutateMock, isPending: false }),
}));

const testPrompt: Prompt = {
  id: "prompt-123",
  title: "T",
  description: "D",
  prompt: "P",
  parameters: [],
  visible: true,
  createdAt: "",
  updatedAt: "",
};
const mockRow: Row<Prompt> = { original: testPrompt } as Row<Prompt>;

describe("ColumnAction (happy path)", () => {
  beforeEach(() => {
    mutateMock.mockClear();
  });

  it("shows dropdown items (happy path)", () => {
    render(<ColumnAction row={mockRow} />);
    fireEvent.click(screen.getByLabelText("Open actions menu"));
    const dropdown = screen.getByTestId("dropdown");
    expect(within(dropdown).getByText("Copy Prompt ID")).toBeInTheDocument();
    expect(within(dropdown).getByText("View Details")).toBeInTheDocument();
    expect(within(dropdown).getByText("Edit Prompt")).toBeInTheDocument();
    expect(within(dropdown).getByText("Delete Prompt")).toBeInTheDocument();
  });

  it("opens details modal on 'View Details'", () => {
    render(<ColumnAction row={mockRow} />);
    fireEvent.click(screen.getByLabelText("Open actions menu"));

    const dropdown = screen.getByTestId("dropdown");
    fireEvent.click(within(dropdown).getByText("View Details")); 

    expect(screen.getByTestId("details-modal")).toBeInTheDocument();
  });

  it("opens edit modal on 'Edit Prompt'", () => {
    render(<ColumnAction row={mockRow} />);
    fireEvent.click(screen.getByLabelText("Open actions menu"));

    const dropdown = screen.getByTestId("dropdown");
    fireEvent.click(within(dropdown).getByText("Edit Prompt"));
    expect(screen.getByTestId("create-modal")).toBeInTheDocument();
  });

  it("opens confirm dialog and calls mutate on 'Yes'", () => {
    render(<ColumnAction row={mockRow} />);
    fireEvent.click(screen.getByLabelText("Open actions menu"));

    const dropdown = screen.getByTestId("dropdown");
    fireEvent.click(within(dropdown).getByText("Delete Prompt"));

    const dialog = screen.getByTestId("confirm-dialog");
    expect(dialog).toHaveAttribute("data-open", "true");

    fireEvent.click(within(dialog).getByText("Yes"));
    expect(mutateMock).toHaveBeenCalledTimes(1);
    expect(mutateMock.mock.calls[0][0]).toBe("prompt-123");
    expect(mutateMock.mock.calls[0][1]).toEqual(expect.objectContaining({ onSuccess: expect.any(Function) }));
  });
});