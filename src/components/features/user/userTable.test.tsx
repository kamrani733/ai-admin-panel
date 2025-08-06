import { render, screen, fireEvent } from "@testing-library/react";
import { useRouter } from "next/navigation";
import UserTable from "./UserTable";
import { UserData } from "@/core/types/user.types";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("./components/UserAvatar", () => {
  return function MockUserAvatar({
    firstName,
    size,
  }: {
    firstName: string;
    size: string;
  }) {
    return (
      <div data-testid={`user-avatar-${firstName}`} data-size={size}>
        {firstName.charAt(0)}
      </div>
    );
  };
});

jest.mock("./components/UserStatusBadge", () => {
  return function MockUserStatusBadge({
    isVerified,
    isBlocked,
  }: {
    isVerified: boolean;
    isBlocked: boolean;
  }) {
    return (
      <div
        data-testid="user-status-badge"
        data-verified={isVerified}
        data-blocked={isBlocked}
      >
        {isBlocked ? "Blocked" : isVerified ? "Verified" : "Unverified"}
      </div>
    );
  };
});

jest.mock("./components/SignupMethodText", () => {
  return function MockSignupMethodText({ method }: { method: number }) {
    return (
      <div data-testid="signup-method">{method === 1 ? "Email" : "Google"}</div>
    );
  };
});

describe("UserTable", () => {
  const mockPush = jest.fn();
  const mockOnBlock = jest.fn();
  const mockOnUnblock = jest.fn();

  const mockUsers: UserData[] = [
    {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1234567890",
      country: "USA",
      city: "New York",
      accountVerified: true,
      isBlocked: false,
      blocked: false,
      signupMethod: 1,
      createdAt: "2023-01-01T00:00:00Z",
      updatedAt: "2023-01-01T00:00:00Z",
      postalCode: "12345",
      language: "en",
      tradeMethod: "manual",
      timeframe: "daily",
      tradeLevel: "beginner",
      taxId: "123456789",
      activePlan: null,
      devices: [],
    },
    {
      id: "2",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@example.com",
      phone: null,
      country: "Canada",
      city: "Toronto",
      accountVerified: false,
      isBlocked: true,
      blocked: true,
      signupMethod: 2,
      createdAt: "2023-02-01T00:00:00Z",
      updatedAt: "2023-02-01T00:00:00Z",
      postalCode: "M5V 3A8",
      language: "en",
      tradeMethod: "automated",
      timeframe: "weekly",
      tradeLevel: "intermediate",
      taxId: "987654321",
      activePlan: null,
      devices: [],
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  test("renders table with correct headers", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("User")).toBeInTheDocument();
    
    const emailHeaders = screen.getAllByText("Email");
    expect(emailHeaders[0]).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Signup Method")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Joined")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();
  });

  test("renders all users in the table", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
    expect(screen.getByText("jane.smith@example.com")).toBeInTheDocument();
  });

  test("displays user information correctly", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();

    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
    expect(screen.getByText("jane.smith@example.com")).toBeInTheDocument();

    expect(screen.getByText("+1234567890")).toBeInTheDocument();
    expect(screen.queryByText("null")).not.toBeInTheDocument();

    expect(screen.getByText("New York, USA")).toBeInTheDocument();
    expect(screen.getByText("Toronto, Canada")).toBeInTheDocument();

    expect(screen.getByText("Jan 01, 2023")).toBeInTheDocument();
    expect(screen.getByText("Feb 01, 2023")).toBeInTheDocument();
  });

  test("renders user avatars correctly", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByTestId("user-avatar-John")).toBeInTheDocument();
    expect(screen.getByTestId("user-avatar-Jane")).toBeInTheDocument();
  });

  test("renders status badges correctly", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const statusBadges = screen.getAllByTestId("user-status-badge");
    expect(statusBadges).toHaveLength(2);

    expect(statusBadges[0]).toHaveAttribute("data-verified", "true");
    expect(statusBadges[0]).toHaveAttribute("data-blocked", "false");

    expect(statusBadges[1]).toHaveAttribute("data-verified", "false");
    expect(statusBadges[1]).toHaveAttribute("data-blocked", "true");
  });

  test("renders signup method text correctly", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const signupMethods = screen.getAllByTestId("signup-method");
    expect(signupMethods).toHaveLength(2);
    expect(signupMethods[0]).toHaveTextContent("Email");
    expect(signupMethods[1]).toHaveTextContent("Google");
  });

  test("handles view details button click", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    
    const allButtons = screen.getAllByRole("button");
    const viewButtons = allButtons.filter(
      (button) =>
        !button.getAttribute("class")?.includes("text-red-600") &&
        !button.getAttribute("class")?.includes("text-green-600")
    );
    expect(viewButtons).toHaveLength(2);

    fireEvent.click(viewButtons[0]);
    expect(mockPush).toHaveBeenCalledWith("/users/1");

    fireEvent.click(viewButtons[1]);
    expect(mockPush).toHaveBeenCalledWith("/users/2");
  });

  test("handles block user button click", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const blockButtons = screen.getAllByRole("button");
    const blockButton = blockButtons.find((button) =>
      button.getAttribute("class")?.includes("text-red-600")
    );

    expect(blockButton).toBeInTheDocument();
    fireEvent.click(blockButton!);
    expect(mockOnBlock).toHaveBeenCalledWith(mockUsers[0]);
  });

  test("handles unblock user button click", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const unblockButtons = screen.getAllByRole("button");
    const unblockButton = unblockButtons.find((button) =>
      button.getAttribute("class")?.includes("text-green-600")
    );

    expect(unblockButton).toBeInTheDocument();
    fireEvent.click(unblockButton!);
    expect(mockOnUnblock).toHaveBeenCalledWith(mockUsers[1]);
  });

  test("shows correct action buttons based on user status", () => {
    render(
      <UserTable
        users={mockUsers}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    const greenButtons = screen
      .getAllByRole("button")
      .filter((button) =>
        button.getAttribute("class")?.includes("text-green-600")
      );
    expect(greenButtons).toHaveLength(1);

    const redButtons = screen
      .getAllByRole("button")
      .filter((button) =>
        button.getAttribute("class")?.includes("text-red-600")
      );
    expect(redButtons).toHaveLength(1);
  });

  test("handles users without optional data gracefully", () => {
    const userWithoutOptionalData: UserData = {
      id: "3",
      firstName: "Bob",
      lastName: "Wilson",
      email: "bob.wilson@example.com",
      phone: null,
      country: null,
      city: null,
      accountVerified: false,
      isBlocked: false,
      blocked: false,
      signupMethod: 1,
      createdAt: "2023-03-01T00:00:00Z",
      updatedAt: "2023-03-01T00:00:00Z",
      postalCode: null,
      language: null,
      tradeMethod: null,
      timeframe: null,
      tradeLevel: null,
      taxId: null,
      activePlan: null,
      devices: [],
    };

    render(
      <UserTable
        users={[userWithoutOptionalData]}
        onBlock={mockOnBlock}
        onUnblock={mockOnUnblock}
      />
    );

    expect(screen.getByText("Bob Wilson")).toBeInTheDocument();
    expect(screen.getByText("bob.wilson@example.com")).toBeInTheDocument();
    expect(screen.getByText("N/A")).toBeInTheDocument();
  });

  test("renders empty table when no users provided", () => {
    render(
      <UserTable users={[]} onBlock={mockOnBlock} onUnblock={mockOnUnblock} />
    );

    expect(screen.getByText("User")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Signup Method")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Joined")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();

    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
    expect(screen.queryByText("Jane Smith")).not.toBeInTheDocument();
  });

  test("does not call onBlock when not provided", () => {
    render(<UserTable users={mockUsers} onUnblock={mockOnUnblock} />);

    const blockButtons = screen
      .getAllByRole("button")
      .filter((button) =>
        button.getAttribute("class")?.includes("text-red-600")
      );

    if (blockButtons.length > 0) {
      fireEvent.click(blockButtons[0]);
      expect(mockOnBlock).not.toHaveBeenCalled();
    }
  });

  test("does not call onUnblock when not provided", () => {
    render(<UserTable users={mockUsers} onBlock={mockOnBlock} />);

    const unblockButtons = screen
      .getAllByRole("button")
      .filter((button) =>
        button.getAttribute("class")?.includes("text-green-600")
      );

    if (unblockButtons.length > 0) {
      fireEvent.click(unblockButtons[0]);
      expect(mockOnUnblock).not.toHaveBeenCalled();
    }
  });
});
