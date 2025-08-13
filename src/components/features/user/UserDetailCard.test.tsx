import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserDetailCard from "./UserDetailCard";
import { UserData } from "@/core/types/user.types";

jest.mock("date-fns", () => ({
  format: jest.fn((date: Date) => {
    const d = new Date(date);
    return `${d.toLocaleString("en-US", {
      month: "short",
      timeZone: "UTC",
    })} ${d
      .getUTCDate()
      .toString()
      .padStart(2, "0")}, ${d.getUTCFullYear()} at ${d
      .getUTCHours()
      .toString()
      .padStart(2, "0")}:${d.getUTCMinutes().toString().padStart(2, "0")}`;
  }),
}));

describe("UserDetailCard Component", () => {
  const mockUser: UserData = {
    id: "1",
    email: "test@example.com",
    firstName: "John",
    lastName: "Doe",
    phone: null,
    country: "USA",
    city: "New York",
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

  it("renders personal information section", () => {
    render(<UserDetailCard user={mockUser} />);
    expect(screen.getByText("Personal Information")).toBeInTheDocument();
  });

  it("renders user details correctly", () => {
    render(<UserDetailCard user={mockUser} />);
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
    expect(screen.getByText("Phone")).toBeInTheDocument();
    expect(screen.getAllByText("Not provided").length).toBeGreaterThan(0);
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("New York, USA")).toBeInTheDocument();
    expect(screen.getByText("Trade Method")).toBeInTheDocument();
    expect(screen.getByText("Manual")).toBeInTheDocument();
    expect(screen.getByText("Trade Level")).toBeInTheDocument();
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
  });

  it("renders formatted dates correctly", () => {
    render(<UserDetailCard user={mockUser} />);
    expect(screen.getByText("Created At")).toBeInTheDocument();
    expect(screen.getByText("Aug 01, 2025 at 00:00")).toBeInTheDocument();
    expect(screen.getByText("Last Updated")).toBeInTheDocument();
    expect(screen.getByText("Aug 05, 2025 at 00:00")).toBeInTheDocument();
  });
});
