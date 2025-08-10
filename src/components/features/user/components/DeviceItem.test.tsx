import { render, screen } from "@testing-library/react";
import DeviceItem from "./DeviceItem";
import { Monitor } from "lucide-react";

jest.mock("date-fns", () => ({
  formatDistanceToNow: jest.fn(() => "about 1 hour ago"),
}));

describe("DeviceItem Component", () => {
  const mockDevice = {
    id: "1",
    deviceName: "Test Device",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/91.0.4472.124",
    ipAddress: "192.168.1.1",
    lastActivity: "2025-08-10T12:00:00Z",
    token: "abc123",
  };

  const mockIcon = Monitor;

  test("renders device details", () => {
    render(<DeviceItem device={mockDevice} icon={mockIcon} />);

    expect(screen.getByText("Test Device")).toBeInTheDocument();
    expect(screen.getByText("Chrome 91 on Windows")).toBeInTheDocument();
    expect(screen.getByText("192.168.1.1")).toBeInTheDocument();
    expect(
      screen.getByText("Last active about 1 hour ago")
    ).toBeInTheDocument();
    expect(screen.getByText("Technical Details")).toBeInTheDocument();
  });
});
