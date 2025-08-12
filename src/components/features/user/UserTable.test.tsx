import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserTable from "./UserTable";
import { UserData } from "@/core/types/user.types";

jest.mock("./components/UserAvatar", () => {
  return function MockUserAvatar({
    firstName,
  }: {
    firstName: string;
    email: string;
  }) {
    return <div data-testid={`user-avatar-${firstName}`}>{firstName}</div>;
  };
});

jest.mock("./components/UserStatusBadge", () => {
  return function MockUserStatusBadge({
    isVerified,
  }: {
    isVerified: boolean;
    isBlocked: boolean;
  }) {
    return (
      <div data-testid="user-status-badge">
        {isVerified ? "Verified" : "Unverified"}
      </div>
    );
  };
});

jest.mock("./components/SignupMethodText", () => {
  return function MockSignupMethodText({ method }: { method: number }) {
    return <div data-testid="signup-method-text">Method {method}</div>;
  };
});

describe("UserTable Component", () => {
  const mockOnBlock = jest.fn();
  const mockOnUnblock = jest.fn();
  const mockOnView = jest.fn();

  const mockUsers: UserData[] = [
    {
      id: "1",
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890",
      country: "USA",
      city: "New York",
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
      updatedAt: "2025-08-01T00:00:00Z",
      activePlan: null,
      devices: [],
      isBlocked: false,
    },
    {
      id: "2",
      email: "jane@example.com",
      firstName: "Jane",
      lastName: "Smith",
      phone: null,
      country: "Canada",
      city: "Toronto",
      postalCode: null,
      language: null,
      tradeMethod: null,
      timeframe: null,
      tradeLevel: null,
      taxId: null,
      signupMethod: 2,
      accountVerified: false,
      blocked: true,
      createdAt: "2025-08-02T00:00:00Z",
      updatedAt: "2025-08-02T00:00:00Z",
      activePlan: null,
      devices: [],
      isBlocked: true,
    },
  ];

  beforeEach(() => {
    mockOnBlock.mockClear();
    mockOnUnblock.mockClear();
    mockOnView.mockClear();
  });

  it("renders table with users", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("User")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Signup Method")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Joined")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();
  });

  it("renders user data correctly", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();
    expect(screen.getByText("+1234567890")).toBeInTheDocument();
    expect(screen.getByText("New York, USA")).toBeInTheDocument();
  });

  it("renders user status badges", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const statusBadges = screen.getAllByTestId("user-status-badge");
    expect(statusBadges).toHaveLength(2);
  });

  it("renders signup method text", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const signupMethods = screen.getAllByTestId("signup-method-text");
    expect(signupMethods).toHaveLength(2);
  });

  it("shows N/A for location when city and country are not provided", () => {
    const userWithoutLocation: UserData = {
      ...mockUsers[0],
      city: null,
      country: null,
    };

    render(
      <UserTable
        users={[userWithoutLocation]}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("N/A")).toBeInTheDocument();
  });

  it("calls onBlock when block button is clicked", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const blockButtons = screen.getAllByTestId("shield-off-icon");
    if (blockButtons.length > 0) {
      fireEvent.click(blockButtons[0]);
      expect(mockOnBlock).toHaveBeenCalledWith(mockUsers[0]);
    }
  });

  it("calls onUnblock when unblock button is clicked", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const unblockButtons = screen.getAllByTestId("shield-icon");
    if (unblockButtons.length > 0) {
      fireEvent.click(unblockButtons[0]);
      expect(mockOnUnblock).toHaveBeenCalledWith(mockUsers[1]);
    }
  });
});
