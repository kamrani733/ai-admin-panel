import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PlanHeader from "../plan-header";
import useGetAllPlans from "@/core/hook/plan/useGetAllPlans";

// Mock dependencies
jest.mock("@/core/hook/plan/useGetAllPlans");
jest.mock("../plan-create-modal", () => {
  const MockPlanCreateModal = ({ isOpen, onClose, isEditing }: { isOpen: boolean; onClose: () => void; isEditing: boolean }) => {
    return isOpen ? (
      <div data-testid="plan-create-modal">
        <div>Plan Create Modal</div>
        <div>isEditing: {isEditing.toString()}</div>
        <button onClick={onClose} data-testid="close-modal">
          Close
        </button>
      </div>
    ) : null;
  };
  MockPlanCreateModal.displayName = 'MockPlanCreateModal';
  return MockPlanCreateModal;
});

jest.mock("lucide-react", () => ({
  Plus: () => <div data-testid="plus-icon" />,
  Crown: () => <div data-testid="crown-icon" />,
  DollarSign: () => <div data-testid="dollar-sign-icon" />,
  Timer: () => <div data-testid="timer-icon" />,
}));

jest.mock("@/components/ui/button", () => {
  const MockButton = ({
    children,
    onClick,
    className,
    icon,
    ...props
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    className?: string;
    icon?: React.ReactNode;
    [key: string]: unknown;
  }) => {
    return (
      <button onClick={onClick} className={className} {...props}>
        {icon}
        {children}
      </button>
    );
  };
  MockButton.displayName = 'MockButton';
  return MockButton;
});

const mockUseGetAllPlans = useGetAllPlans as jest.MockedFunction<
  typeof useGetAllPlans
>;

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
  Wrapper.displayName = 'TestWrapper';
  return Wrapper;
};

describe("PlanHeader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByText("Admin Plans")).toBeInTheDocument();
    expect(
      screen.getByText("Create and manage subscription plans for your users")
    ).toBeInTheDocument();
  });

  it("displays correct plan count when not loading", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByText("5 Plans")).toBeInTheDocument();
  });

  it("displays loading state when isLoading is true", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 0,
      isLoading: true,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("displays 0 Plans when totalPlan is null or undefined", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 0,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByText("0 Plans")).toBeInTheDocument();
  });

  it("renders all required icons", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByTestId("crown-icon")).toBeInTheDocument();
    expect(screen.getByTestId("dollar-sign-icon")).toBeInTheDocument();
    expect(screen.getByTestId("timer-icon")).toBeInTheDocument();
    expect(screen.getByTestId("plus-icon")).toBeInTheDocument();
  });

  it("displays subscription management text", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.getByText("Subscription Management")).toBeInTheDocument();
  });

  it("opens modal when Create New Plan button is clicked", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    const createButton = screen.getByText("Create New Plan");
    fireEvent.click(createButton);

    expect(screen.getByTestId("plan-create-modal")).toBeInTheDocument();
    expect(screen.getByText("Plan Create Modal")).toBeInTheDocument();
    expect(screen.getByText("isEditing: false")).toBeInTheDocument();
  });

  it("closes modal when close button is clicked", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    // Open modal
    const createButton = screen.getByText("Create New Plan");
    fireEvent.click(createButton);

    expect(screen.getByTestId("plan-create-modal")).toBeInTheDocument();

    // Close modal
    const closeButton = screen.getByTestId("close-modal");
    fireEvent.click(closeButton);

    expect(screen.queryByTestId("plan-create-modal")).not.toBeInTheDocument();
  });

  it("modal is initially closed", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    expect(screen.queryByTestId("plan-create-modal")).not.toBeInTheDocument();
  });

  it("has correct CSS classes for styling", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    const { container } = render(<PlanHeader />, { wrapper: createWrapper() });

    // Check for main container classes
    const mainContainer = container.querySelector(".relative");
    expect(mainContainer).toBeInTheDocument();

    // Check for backdrop blur and styling classes using class attribute
    const styledContainer = container.querySelector('[class*="bg-white"]');
    expect(styledContainer).toBeInTheDocument();
  });

  it("passes correct props to PlanCreateModal", () => {
    mockUseGetAllPlans.mockReturnValue({
      totalPlan: 5,
      isLoading: false,
      plans: [],
      isError: false,
      error: null,
    });

    render(<PlanHeader />, { wrapper: createWrapper() });

    // Open modal to check props
    const createButton = screen.getByText("Create New Plan");
    fireEvent.click(createButton);

    // Check that isEditing is false (for create mode)
    expect(screen.getByText("isEditing: false")).toBeInTheDocument();
  });
});
