import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserDetailHeader from "./UserDetailHeader";
import { UserData } from "@/core/types/user.types";

jest.mock(
  "./components/UserAvatar",
  () =>
    ({ firstName, email, size }: any) =>
      <div data-testid="user-avatar">Avatar for {firstName}</div>
);
jest.mock("./components/SignupMethodText", () => ({ method }: any) => (
  <span data-testid="signup-method">Method {method}</span>
));
jest.mock(
  "./components/UserStatusBadge",
  () =>
    ({ isVerified, isBlocked, size }: any) =>
      (
        <div data-testid="status-badge">
          {isVerified ? "Verified" : "Unverified"}/
          {isBlocked ? "Blocked" : "Active"}
        </div>
      )
);
jest.mock(
  "@/components/ui/button",
  () =>
    ({ children, onClick, disabled, className, variant }: any) =>
      (
        <button
          data-testid={
            variant === "destructive"
              ? "block-button"
              : variant === "outline"
              ? "back-button"
              : "unblock-button"
          }
          onClick={onClick}
          disabled={disabled}
          className={className}
        >
          {children}
        </button>
      )
);

describe("UserDetailHeader Component", () => {
  const mockUser: UserData = {
    id: "1",
    email: "test@example.com",
    firstName: "John",
    lastName: "Doe",
    phone: null,
    country: null,
    city: null,
    postalCode: null,
    language: null,
    tradeMethod: null,
    timeframe: null,
    tradeLevel: null,
    taxId: null,
    signupMethod: 1,
    accountVerified: true,
    blocked: false,
    createdAt: "2025-08-01T00:00:00Z",
    updatedAt: "2025-08-05T00:00:00Z",
    activePlan: null,
    devices: [],
    isBlocked: false,
  };

  const defaultProps = {
    user: mockUser,
    onGoBack: jest.fn(),
    onBlock: jest.fn(),
    onUnblock: jest.fn(),
    isBlocking: false,
    isUnblocking: false,
  };

  it("renders user details correctly", () => {
    render(<UserDetailHeader {...defaultProps} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
    expect(screen.getByTestId("signup-method")).toHaveTextContent("Method 1");
    expect(screen.getByTestId("status-badge")).toHaveTextContent(
      "Verified/Active"
    );
  });

  it("renders block button when user is not blocked", () => {
    render(<UserDetailHeader {...defaultProps} />);
    expect(screen.getByTestId("block-button")).toHaveTextContent("Block User");
    expect(screen.getByTestId("block-button")).not.toBeDisabled();
  });

  it("renders unblock button when user is blocked", () => {
    render(
      <UserDetailHeader
        {...defaultProps}
        user={{ ...mockUser, isBlocked: true }}
      />
    );
    expect(screen.getByTestId("unblock-button")).toHaveTextContent(
      "Unblock User"
    );
    expect(screen.getByTestId("unblock-button")).not.toBeDisabled();
  });

  it("handles back button click", () => {
    render(<UserDetailHeader {...defaultProps} />);
    const backButton = screen.getByTestId("back-button");
    fireEvent.click(backButton);
    expect(defaultProps.onGoBack).toHaveBeenCalled();
  });

  it("handles block button click when user is not blocked", () => {
    render(<UserDetailHeader {...defaultProps} />);
    const blockButton = screen.getByTestId("block-button");
    fireEvent.click(blockButton);
    expect(defaultProps.onBlock).toHaveBeenCalled();
  });

  it("disables block button when isBlocking is true", () => {
    render(<UserDetailHeader {...defaultProps} isBlocking={true} />);
    expect(screen.getByTestId("block-button")).toHaveTextContent("Blocking...");
    expect(screen.getByTestId("block-button")).toBeDisabled();
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
