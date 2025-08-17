import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserContent from "./UserContent";
import { UserData, UserViewMode } from "@/core/types/user.types";

jest.mock("./UserCard", () => {
  const MockUserCard = ({ user }: { user: UserData }) => (
    <div data-testid={`user-card-${user.id}`}>UserCard for {user.firstName}</div>
  );
  MockUserCard.displayName = "MockUserCard";
  return MockUserCard;
});
jest.mock("./UserTable", () => {
  const MockUserTable = ({ users }: { users: UserData[] }) => (
    <div data-testid="user-table">UserTable with {users.length} users</div>
  );
  MockUserTable.displayName = "MockUserTable";
  return MockUserTable;
});

describe("UserContent Component", () => {
  const mockUsers: UserData[] = [
    {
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
      updatedAt: "2025-08-01T00:00:00Z",
      activePlan: null,
      devices: [],
      isBlocked: false,
    },
  ];

  const defaultProps = {
    users: mockUsers,
    viewMode: "grid" as UserViewMode,
    onBlock: jest.fn(),
    onUnblock: jest.fn(),
    onViewDetails: jest.fn(),
  };

  it("renders no users message when users array is empty", () => {
    render(<UserContent {...defaultProps} users={[]} />);
    expect(screen.getByText("No Users Found")).toBeInTheDocument();
    expect(
      screen.getByText(
        "No users match your current filters. Try adjusting your search criteria."
      )
    ).toBeInTheDocument();
  });

  it("renders UserCard components in grid view", () => {
    render(<UserContent {...defaultProps} viewMode="grid" />);
    expect(screen.getByTestId("user-card-1")).toHaveTextContent(
      "UserCard for John"
    );
  });

  it("renders UserTable in table view", () => {
    render(<UserContent {...defaultProps} viewMode="table" />);
    expect(screen.getByTestId("user-table")).toHaveTextContent(
      "UserTable with 1 users"
    );
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
