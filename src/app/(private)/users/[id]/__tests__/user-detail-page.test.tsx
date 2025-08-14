import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";

// Mocks for router with controllable push
const pushMock = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
    replace: jest.fn(),
    back: jest.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
  useParams: () => ({ id: "1" }),
}));

// Mock hooks so we can control states per test
const useUserMock = jest.fn();
const useBlockUserMock = jest.fn(() => ({ mutate: jest.fn(), isPending: false }));
const useUnblockUserMock = jest.fn(() => ({ mutate: jest.fn(), isPending: false }));
jest.mock("@/core/hook/user/useUsers", () => ({
  useUser: (id?: any) => useUserMock(id),
  useBlockUser: () => useBlockUserMock(),
  useUnblockUser: () => useUnblockUserMock(),
}));

// Mock child components to keep tests simple and stable
jest.mock("@/components/features/user/UserDetailLoadingState", () => () => (
  <div data-testid="user-detail-loading-state" />
));
jest.mock("@/components/features/user/UserErrorState", () => ({ error, onRetry }: any) => (
  <div data-testid="user-error-state" onClick={onRetry}>
    {String(error)}
  </div>
));
jest.mock("@/components/features/user/UserDetailHeader", () => ({ user }: any) => (
  <div data-testid="user-detail-header">Header for {user?.id}</div>
));
jest.mock("@/components/features/user/UserDetailCard", () => ({ user }: any) => (
  <div data-testid="user-detail-card">Detail {user?.id}</div>
));
jest.mock("@/components/features/user/UserDevicesCard", () => ({ user }: any) => (
  <div data-testid="user-devices-card">Devices {user?.id}</div>
));
jest.mock("@/components/features/user/UserActivityCard", () => ({ user }: any) => (
  <div data-testid="user-activity-card">Activity {user?.id}</div>
));

// Import the page AFTER mocks
import UserDetailPage from "@/app/(private)/users/[id]/page";

describe("UserDetailPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders loading state", () => {
    useUserMock.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
      refetch: jest.fn(),
    });

    render(<UserDetailPage />);
    expect(screen.getByTestId("user-detail-loading-state")).toBeInTheDocument();
  });

  it("renders error state", () => {
    const error = new Error("failed");
    useUserMock.mockReturnValue({
      data: undefined,
      isLoading: false,
      error,
      refetch: jest.fn(),
    });

    render(<UserDetailPage />);
    expect(screen.getByTestId("user-error-state")).toBeInTheDocument();
  });

  it("renders not found state and navigates back", () => {
    useUserMock.mockReturnValue({
      data: null,
      isLoading: false,
      error: null,
      refetch: jest.fn(),
    });

    render(<UserDetailPage />);
    expect(screen.getByText("User Not Found")).toBeInTheDocument();

    const backButton = screen.getByRole("button", { name: /back to users/i });
    fireEvent.click(backButton);
    expect(pushMock).toHaveBeenCalledWith("/users");
  });

  it("renders detail sections when user exists", () => {
    const mockUser = {
      id: "1",
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      isBlocked: false,
    };

    useUserMock.mockReturnValue({
      data: mockUser,
      isLoading: false,
      error: null,
      refetch: jest.fn(),
    });

    render(<UserDetailPage />);

    expect(screen.getByTestId("user-detail-header")).toBeInTheDocument();
    expect(screen.getByTestId("user-detail-card")).toBeInTheDocument();
    expect(screen.getByTestId("user-devices-card")).toBeInTheDocument();
    expect(screen.getByTestId("user-activity-card")).toBeInTheDocument();
  });
});


