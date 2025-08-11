import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanCreateModal from "../plan-create-modal";
import { useCreatePlan } from "@/core/hook/plan/useCreatePlan";
import { useEditPlan } from "@/core/hook/plan/useEditPlan";
import { Plan } from "@/core/types/plan.type";

// Mock dependencies
jest.mock("@/core/hook/plan/useCreatePlan");
jest.mock("@/core/hook/plan/useEditPlan");
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));
jest.mock("react-hook-form", () => ({
  useForm: () => ({
    control: {},
    handleSubmit:
      (fn: (data: object) => void) => (e?: { preventDefault?: () => void }) => {
        e?.preventDefault?.();
        fn({});
      },
    formState: { errors: {} },
    reset: jest.fn(),
  }),
  useFieldArray: () => ({
    fields: [{ id: "1" }],
    append: jest.fn(),
    remove: jest.fn(),
  }),
  Controller: ({
    render,
  }: {
    render: (props: {
      field: { value: string; onChange: () => void };
    }) => React.ReactNode;
  }) => render({ field: { value: "", onChange: jest.fn() } }),
  FormProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  useFormContext: () => ({ getFieldState: () => ({}) }),
}));

// Mock UI components
jest.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
    open ? <div role="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
}));

jest.mock("@/components/ui/form", () => ({
  Form: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="form">{children}</div>
  ),
  FormControl: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="form-control">{children}</div>
  ),
  FormField: () => <div data-testid="form-field">Mock FormField</div>,
  FormItem: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="form-item">{children}</div>
  ),
  FormLabel: ({ children }: { children: React.ReactNode }) => (
    <label data-testid="form-label">{children}</label>
  ),
  FormMessage: () => <div data-testid="form-message"></div>,
}));

jest.mock("@/components/ui/input", () => ({
  default: (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} />
  ),
}));
jest.mock("@/components/ui/textarea", () => ({
  Textarea: (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea {...props} />
  ),
}));
jest.mock("@/components/ui/button", () => {
  const Button = (
    props: React.ButtonHTMLAttributes<HTMLButtonElement> & {
      children?: React.ReactNode;
    }
  ) => <button {...props}>{props.children}</button>;
  return Button;
});

jest.mock("lucide-react", () => ({
  Loader2: () => <div data-testid="loader2-icon" />,
  Plus: () => <div data-testid="plus-icon" />,
  Trash2: () => <div data-testid="trash2-icon" />,
  DollarSign: () => <div data-testid="dollar-sign-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  MessageSquare: () => <div data-testid="message-square-icon" />,
  Percent: () => <div data-testid="percent-icon" />,
  Save: () => <div data-testid="save-icon" />,
}));

const mockUseCreatePlan = useCreatePlan as jest.MockedFunction<
  typeof useCreatePlan
>;
const mockUseEditPlan = useEditPlan as jest.MockedFunction<typeof useEditPlan>;

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

const testPlan: Plan = {
  id: "1",
  title: "Basic",
  description: "Basic plan",
  features: ["Chat"],
  duration: 30,
  price: 20,
  chatLimit: 200,
  vat: 20,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
};

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  isEditing: false,
};

describe("PlanCreateModal", () => {
  beforeEach(() => {
    mockUseCreatePlan.mockReturnValue({ mutate: jest.fn(), isPending: false });
    mockUseEditPlan.mockReturnValue({ mutate: jest.fn(), isPending: false });
  });

  it("renders modal when open", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("shows edit mode title when editing", () => {
    render(
      <PlanCreateModal {...defaultProps} isEditing initialData={testPlan} />,
      { wrapper: TestWrapper }
    );
    expect(screen.getByText("Edit Plan")).toBeInTheDocument();
  });

  it("renders form fields correctly", () => {
    render(<PlanCreateModal {...defaultProps} />, { wrapper: TestWrapper });
    expect(screen.getAllByTestId("form-field")).toHaveLength(7);
    expect(screen.getByTestId("form")).toBeInTheDocument();
  });
});
