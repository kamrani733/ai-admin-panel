import { render, screen } from '@testing-library/react';
import UserDevicesCard from './UserDevicesCard';
import { UserData, DeviceData } from '@/core/types/user.types';


jest.mock('./components/DeviceItem', () => {
  return function MockDeviceItem({ device, icon: Icon }: { device: DeviceData; icon: React.ComponentType<{ size?: number; className?: string; 'data-testid'?: string }> }) {
    return (
      <div data-testid={`device-item-${device.id}`}>
        <Icon data-testid={`device-icon-${device.id}`} />
        <span>{device.deviceName}</span>
        <span>{device.ipAddress}</span>
        <span>{device.lastActivity}</span>
      </div>
    );
  };
});

describe('UserDevicesCard', () => {
  const mockUser: UserData = {
    id: '1',
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+1234567890',
    country: 'US',
    city: 'New York',
    postalCode: '10001',
    language: 'en',
    tradeMethod: 'manual',
    timeframe: 'daily',
    tradeLevel: 'beginner',
    taxId: '123456789',
    signupMethod: 1,
    accountVerified: true,
    blocked: false,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
    activePlan: null,
    devices: [],
    isBlocked: false,
  };

  const createMockDevice = (overrides: Partial<DeviceData> = {}): DeviceData => ({
    id: 'device-1',
    deviceName: 'iPhone 12',
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15',
    lastActivity: new Date().toISOString(),
    token: 'token-1',
    ...overrides,
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the component with correct title', () => {
    render(<UserDevicesCard user={mockUser} />);

    expect(screen.getByText('Connected Devices')).toBeInTheDocument();
  });

  test('renders active and inactive device counts', () => {
    const now = new Date();
    const activeDevice = createMockDevice({
      id: 'active-1',
      lastActivity: now.toISOString(),
    });
    const inactiveDevice = createMockDevice({
      id: 'inactive-1',
      lastActivity: new Date(now.getTime() - 25 * 60 * 60 * 1000).toISOString(), 
    });

    const userWithDevices = {
      ...mockUser,
      devices: [activeDevice, inactiveDevice],
    };

    render(<UserDevicesCard user={userWithDevices} />);

    expect(screen.getByText('1 Active')).toBeInTheDocument();
    expect(screen.getByText('1 Inactive')).toBeInTheDocument();
  });

  test('renders no devices message when user has no devices', () => {
    render(<UserDevicesCard user={mockUser} />);

    expect(screen.getByText('No devices connected')).toBeInTheDocument();
    expect(screen.getByTestId('smartphone-icon')).toBeInTheDocument();
  });

  test('renders active devices section when there are recently active devices', () => {
    const activeDevice = createMockDevice({
      id: 'active-1',
      lastActivity: new Date().toISOString(),
    });

    const userWithActiveDevices = {
      ...mockUser,
      devices: [activeDevice],
    };

    render(<UserDevicesCard user={userWithActiveDevices} />);

    expect(screen.getByText('Recently Active (Last 24 hours)')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-active-1')).toBeInTheDocument();
  });

  test('renders inactive devices section when there are inactive devices', () => {
    const inactiveDevice = createMockDevice({
      id: 'inactive-1',
      lastActivity: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), 
    });

    const userWithInactiveDevices = {
      ...mockUser,
      devices: [inactiveDevice],
    };

    render(<UserDevicesCard user={userWithInactiveDevices} />);

    expect(screen.getByText('Inactive Devices')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-inactive-1')).toBeInTheDocument();
  });

  test('renders both active and inactive sections when both types exist', () => {
    const activeDevice = createMockDevice({
      id: 'active-1',
      lastActivity: new Date().toISOString(),
    });
    const inactiveDevice = createMockDevice({
      id: 'inactive-1',
      lastActivity: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
    });

    const userWithBothDevices = {
      ...mockUser,
      devices: [activeDevice, inactiveDevice],
    };

    render(<UserDevicesCard user={userWithBothDevices} />);

    expect(screen.getByText('Recently Active (Last 24 hours)')).toBeInTheDocument();
    expect(screen.getByText('Inactive Devices')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-active-1')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-inactive-1')).toBeInTheDocument();
  });

  test('handles null devices array', () => {
    const userWithNullDevices = {
      ...mockUser,
      devices: null as unknown as DeviceData[],
    };

    render(<UserDevicesCard user={userWithNullDevices} />);

    expect(screen.getByText('No devices connected')).toBeInTheDocument();
    expect(screen.getByText('0 Active')).toBeInTheDocument();
    expect(screen.getByText('0 Inactive')).toBeInTheDocument();
  });

  test('handles undefined devices array', () => {
    const userWithUndefinedDevices = {
      ...mockUser,
      devices: undefined as unknown as DeviceData[],
    };

    render(<UserDevicesCard user={userWithUndefinedDevices} />);

    expect(screen.getByText('No devices connected')).toBeInTheDocument();
    expect(screen.getByText('0 Active')).toBeInTheDocument();
    expect(screen.getByText('0 Inactive')).toBeInTheDocument();
  });

  test('renders with correct styling classes', () => {
    render(<UserDevicesCard user={mockUser} />);

    const container = screen.getByText('Connected Devices').closest('div')?.parentElement;
    expect(container).toHaveClass('bg-white');
    expect(container).toHaveClass('dark:bg-gray-800');
    expect(container).toHaveClass('rounded-lg');
    expect(container).toHaveClass('shadow');
    expect(container).toHaveClass('p-6');
  });

  test('renders title with correct styling', () => {
    render(<UserDevicesCard user={mockUser} />);

    const title = screen.getByText('Connected Devices');
    expect(title).toHaveClass('text-lg');
    expect(title).toHaveClass('font-semibold');
    expect(title).toHaveClass('text-gray-900');
    expect(title).toHaveClass('dark:text-white');
  });

  test('renders active count with correct styling', () => {
    render(<UserDevicesCard user={mockUser} />);

    const activeCountContainer = screen.getByText('0 Active').closest('div');
    expect(activeCountContainer).toHaveClass('text-green-600');
  });

  test('renders inactive count with correct styling', () => {
    render(<UserDevicesCard user={mockUser} />);

    const inactiveCountContainer = screen.getByText('0 Inactive').closest('div');
    expect(inactiveCountContainer).toHaveClass('text-gray-500');
  });

  test('renders no devices message with correct styling', () => {
    render(<UserDevicesCard user={mockUser} />);

    const noDevicesMessage = screen.getByText('No devices connected');
    expect(noDevicesMessage).toHaveClass('text-gray-500');
    expect(noDevicesMessage).toHaveClass('dark:text-gray-400');
  });

  test('correctly identifies recently active devices (within 24 hours)', () => {
    const now = new Date();
    const activeDevice = createMockDevice({
      id: 'active-1',
      lastActivity: now.toISOString(),
    });
    const device23HoursAgo = createMockDevice({
      id: 'active-2',
      lastActivity: new Date(now.getTime() - 23 * 60 * 60 * 1000).toISOString(),
    });
    const device24HoursAgo = createMockDevice({
      id: 'active-3',
      lastActivity: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
    });

    const userWithDevices = {
      ...mockUser,
      devices: [activeDevice, device23HoursAgo, device24HoursAgo],
    };

    render(<UserDevicesCard user={userWithDevices} />);

    
    expect(screen.getByText('2 Active')).toBeInTheDocument();
    expect(screen.getByText('1 Inactive')).toBeInTheDocument();
  });

  test('correctly identifies inactive devices (more than 24 hours)', () => {
    const now = new Date();
    const device25HoursAgo = createMockDevice({
      id: 'inactive-1',
      lastActivity: new Date(now.getTime() - 25 * 60 * 60 * 1000).toISOString(),
    });
    const device48HoursAgo = createMockDevice({
      id: 'inactive-2',
      lastActivity: new Date(now.getTime() - 48 * 60 * 60 * 1000).toISOString(),
    });

    const userWithDevices = {
      ...mockUser,
      devices: [device25HoursAgo, device48HoursAgo],
    };

    render(<UserDevicesCard user={userWithDevices} />);

    expect(screen.getByText('0 Active')).toBeInTheDocument();
    expect(screen.getByText('2 Inactive')).toBeInTheDocument();
  });

  test('renders wifi and wifi-off icons correctly', () => {
    render(<UserDevicesCard user={mockUser} />);

    
    const wifiIcons = screen.getAllByTestId(/wifi/);
    expect(wifiIcons.length).toBeGreaterThan(0);
  });

  test('renders smartphone icon for no devices state', () => {
    render(<UserDevicesCard user={mockUser} />);

    const smartphoneIcon = screen.getByTestId('smartphone-icon');
    expect(smartphoneIcon).toBeInTheDocument();
    expect(smartphoneIcon).toHaveClass('text-gray-400');
  });

  test('passes correct props to DeviceItem components', () => {
    const activeDevice = createMockDevice({
      id: 'active-1',
      deviceName: 'Test iPhone',
      lastActivity: new Date().toISOString(),
    });

    const userWithDevices = {
      ...mockUser,
      devices: [activeDevice],
    };

    render(<UserDevicesCard user={userWithDevices} />);

    const deviceItem = screen.getByTestId('device-item-active-1');
    expect(deviceItem).toBeInTheDocument();
    expect(deviceItem).toHaveTextContent('Test iPhone');
  });

  test('handles edge case with exactly 24 hours ago device', () => {
    const now = new Date();
    const deviceExactly24HoursAgo = createMockDevice({
      id: 'edge-1',
      lastActivity: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
    });

    const userWithDevices = {
      ...mockUser,
      devices: [deviceExactly24HoursAgo],
    };

    render(<UserDevicesCard user={userWithDevices} />);

    
    
    expect(screen.getByText('0 Active')).toBeInTheDocument();
    expect(screen.getByText('1 Inactive')).toBeInTheDocument();
  });

  test('handles multiple devices with mixed activity status', () => {
    const now = new Date();
    const activeDevice1 = createMockDevice({
      id: 'active-1',
      lastActivity: now.toISOString(),
    });
    const activeDevice2 = createMockDevice({
      id: 'active-2',
      lastActivity: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(), 
    });
    const inactiveDevice1 = createMockDevice({
      id: 'inactive-1',
      lastActivity: new Date(now.getTime() - 25 * 60 * 60 * 1000).toISOString(), 
    });
    const inactiveDevice2 = createMockDevice({
      id: 'inactive-2',
      lastActivity: new Date(now.getTime() - 48 * 60 * 60 * 1000).toISOString(), 
    });

    const userWithMixedDevices = {
      ...mockUser,
      devices: [activeDevice1, activeDevice2, inactiveDevice1, inactiveDevice2],
    };

    render(<UserDevicesCard user={userWithMixedDevices} />);

    expect(screen.getByText('2 Active')).toBeInTheDocument();
    expect(screen.getByText('2 Inactive')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-active-1')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-active-2')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-inactive-1')).toBeInTheDocument();
    expect(screen.getByTestId('device-item-inactive-2')).toBeInTheDocument();
  });
}); 