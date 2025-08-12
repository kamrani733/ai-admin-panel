import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserDevicesCard from "./UserDevicesCard";
import { UserData, DeviceData } from "@/core/types/user.types";

jest.mock("./components/DeviceItem", () => {
  const MockDeviceItem = ({ device, icon: Icon }: { device: DeviceData; icon: React.ComponentType<{ size: number }> }) => (
    <div data-testid={`device-item-${device.id}`}>
      <Icon size={16} /> Device {device.deviceName}
    </div>
  );
  MockDeviceItem.displayName = 'MockDeviceItem';
  return MockDeviceItem;
});

beforeAll(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2025-08-12T00:00:00Z"));
});

afterAll(() => {
  jest.useRealTimers();
});

describe("UserDevicesCard Component", () => {
  const mockUserNoDevices: UserData = {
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
  };

  const mockDevices: DeviceData[] = [
    {
      id: "1",
      deviceName: "iPhone",
      ipAddress: "192.168.1.1",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
      lastActivity: "2025-08-11T01:00:00Z",
      token: "token1",
    },
    {
      id: "2",
      deviceName: "Windows PC",
      ipAddress: "192.168.1.2",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      lastActivity: "2025-08-10T23:00:00Z",
      token: "token2",
    },
  ];

  const mockUserWithDevices: UserData = {
    ...mockUserNoDevices,
    devices: mockDevices,
  };

  it("renders no devices message when there are no devices", () => {
    render(<UserDevicesCard user={mockUserNoDevices} />);
    expect(screen.getByText("No devices connected")).toBeInTheDocument();
    expect(screen.getByTestId("smartphone-icon")).toBeInTheDocument();
  });

  it("renders device counts correctly", () => {
    render(<UserDevicesCard user={mockUserWithDevices} />);
    expect(screen.getByText("1 Active")).toBeInTheDocument();
    expect(screen.getByText("1 Inactive")).toBeInTheDocument();
    expect(screen.getAllByTestId("wifi-icon")).toHaveLength(2);
    expect(screen.getAllByTestId("wifi-off-icon")).toHaveLength(2);
  });

  it("separates active and inactive devices correctly", () => {
    render(<UserDevicesCard user={mockUserWithDevices} />);
    expect(
      screen.getByText("Recently Active (Last 24 hours)")
    ).toBeInTheDocument();
    expect(screen.getByText("Inactive Devices")).toBeInTheDocument();
    expect(screen.getByTestId("device-item-1")).toHaveTextContent(
      "Device iPhone"
    );
    expect(screen.getByTestId("device-item-2")).toHaveTextContent(
      "Device Windows PC"
    );
  });
});
