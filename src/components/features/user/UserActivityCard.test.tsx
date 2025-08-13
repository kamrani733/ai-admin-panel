import { render, screen } from "@testing-library/react";
import UserActivityCard from "./UserActivityCard";

const mockDate = new Date("2025-08-11T00:00:00Z");
jest.spyOn(global.Date, "now").mockImplementation(() => mockDate.getTime());

jest.mock("date-fns", () => ({
  format: jest.fn((date: Date) => {
    const d = new Date(date);

    const month = d.toLocaleString("en-US", {
      month: "short",
      timeZone: "UTC",
    });
    const day = d.getUTCDate().toString().padStart(2, "0");
    const year = d.getUTCFullYear();
    const hours = d.getUTCHours().toString().padStart(2, "0");
    const minutes = d.getUTCMinutes().toString().padStart(2, "0");
    return `${month} ${day}, ${year} at ${hours}:${minutes}`;
  }),
}));

describe("UserActivityCard Component", () => {
  const mockUser = {
    id: "1",
    email: "test@example.com",
    firstName: "John",
    lastName: "Doe",
    phone: null,
    country: null,
    city: null,
    postalCode: null,
    language: null,
    tradeMethod: "Manual",
    timeframe: null,
    tradeLevel: "Intermediate",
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

  test("renders activity stats", () => {
    render(<UserActivityCard user={mockUser} />);
    expect(screen.getByText("Activity & Stats")).toBeInTheDocument();
    expect(screen.getByText("10 days")).toBeInTheDocument();
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
    expect(screen.getByText("Manual")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
  });

  test("renders recent activity", () => {
    render(<UserActivityCard user={mockUser} />);
    expect(screen.getByText("Account created")).toBeInTheDocument();
    expect(screen.getByText("Aug 01, 2025 at 00:00")).toBeInTheDocument();
    expect(screen.getByText("Profile updated")).toBeInTheDocument();
    expect(screen.getByText("Aug 05, 2025 at 00:00")).toBeInTheDocument();
    expect(screen.getByText("Account verified")).toBeInTheDocument();
    expect(screen.getByText("Verification completed")).toBeInTheDocument();
  });
});
