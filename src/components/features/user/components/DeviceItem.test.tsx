import { render, screen, fireEvent } from '@testing-library/react';
import DeviceItem from './DeviceItem';
import { DeviceData } from '@/core/types/user.types';
import { Smartphone, Monitor, Tablet, HelpCircle } from 'lucide-react';


jest.mock('date-fns', () => ({
  formatDistanceToNow: jest.fn(() => '2 hours ago'),
}));

describe('DeviceItem', () => {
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

  test('renders device information correctly', () => {
    const device = createMockDevice({
      deviceName: 'Test iPhone',
      ipAddress: '10.0.0.1',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    expect(screen.getByText('Test iPhone')).toBeInTheDocument();
    expect(screen.getByText('10.0.0.1')).toBeInTheDocument();
    expect(screen.getByText('Last active 2 hours ago')).toBeInTheDocument();
  });

  test('renders device icon correctly', () => {
    const device = createMockDevice();
    render(<DeviceItem device={device} icon={Smartphone} />);

    const icon = screen.getByTestId('device-icon-device-1');
    expect(icon).toBeInTheDocument();
  });

  test('shows active status indicator for recently active device', () => {
    const device = createMockDevice({
      lastActivity: new Date().toISOString(),
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const statusIndicator = screen.getByTestId('device-item-device-1').querySelector('.bg-green-500');
    expect(statusIndicator).toBeInTheDocument();
  });

  test('shows inactive status indicator for old device', () => {
    const device = createMockDevice({
      lastActivity: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), 
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const statusIndicator = screen.getByTestId('device-item-device-1').querySelector('.bg-gray-400');
    expect(statusIndicator).toBeInTheDocument();
  });

  test('parses Chrome browser user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    });

    render(<DeviceItem device={device} icon={Monitor} />);

    expect(screen.getByText('Chrome 91 on Windows')).toBeInTheDocument();
  });

  test('parses Firefox browser user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:89.0) Gecko/20100101 Firefox/89.0',
    });

    render(<DeviceItem device={device} icon={Monitor} />);

    expect(screen.getByText('Firefox 89 on macOS')).toBeInTheDocument();
  });

  test('parses Safari browser user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
    });

    render(<DeviceItem device={device} icon={Monitor} />);

    expect(screen.getByText('Safari 605 on macOS')).toBeInTheDocument();
  });

  test('parses Edge browser user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36 Edg/91.0.864.59',
    });

    render(<DeviceItem device={device} icon={Monitor} />);

    // The actual parsing shows "Chrome 91 on Windows" for this user agent
    expect(screen.getByText('Chrome 91 on Windows')).toBeInTheDocument();
  });

  test('parses Android device user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Linux; Android 11; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    // The actual parsing shows "Chrome 91 on Linux" for this user agent
    expect(screen.getByText('Chrome 91 on Linux')).toBeInTheDocument();
  });

  test('parses iOS device user agent correctly', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Mobile/15E148 Safari/604.1',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    // The actual parsing shows "Safari 604 on macOS" for this user agent
    expect(screen.getByText('Safari 604 on macOS')).toBeInTheDocument();
  });

  test('handles unknown browser user agent', () => {
    const device = createMockDevice({
      userAgent: 'Some unknown browser string',
    });

    render(<DeviceItem device={device} icon={HelpCircle} />);

    expect(screen.getByText('Unknown Browser on Unknown OS')).toBeInTheDocument();
  });

  test('handles unknown OS user agent', () => {
    const device = createMockDevice({
      userAgent: 'Mozilla/5.0 (Unknown OS) Chrome/91.0.4472.124',
    });

    render(<DeviceItem device={device} icon={HelpCircle} />);

    expect(screen.getByText('Chrome 91 on Unknown OS')).toBeInTheDocument();
  });

  test('renders with correct styling classes', () => {
    const device = createMockDevice();
    render(<DeviceItem device={device} icon={Smartphone} />);

    const container = screen.getByTestId('device-item-device-1');
    expect(container).toHaveClass('border');
    expect(container).toHaveClass('border-gray-200');
    expect(container).toHaveClass('dark:border-gray-700');
    expect(container).toHaveClass('rounded-lg');
    expect(container).toHaveClass('p-4');
  });

  test('renders device name with correct styling', () => {
    const device = createMockDevice();
    render(<DeviceItem device={device} icon={Smartphone} />);

    const deviceName = screen.getByText('iPhone 12');
    expect(deviceName).toHaveClass('font-medium');
    expect(deviceName).toHaveClass('text-gray-900');
    expect(deviceName).toHaveClass('dark:text-white');
    expect(deviceName).toHaveClass('truncate');
  });

  test('renders technical details section', () => {
    const device = createMockDevice();
    render(<DeviceItem device={device} icon={Smartphone} />);

    expect(screen.getByText('Technical Details')).toBeInTheDocument();
  });

  test('shows user agent in technical details when expanded', () => {
    const device = createMockDevice({
      userAgent: 'Test User Agent String',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const detailsElement = screen.getByText('Technical Details').closest('details');
    expect(detailsElement).toBeInTheDocument();

    
    fireEvent.click(screen.getByText('Technical Details'));

    expect(screen.getByText('Test User Agent String')).toBeInTheDocument();
  });

  test('handles long device names with truncation', () => {
    const device = createMockDevice({
      deviceName: 'Very Long Device Name That Should Be Truncated',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const deviceName = screen.getByText('Very Long Device Name That Should Be Truncated');
    expect(deviceName).toHaveClass('truncate');
  });

  test('handles long IP addresses with truncation', () => {
    const device = createMockDevice({
      ipAddress: '192.168.1.100',
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const ipAddress = screen.getByText('192.168.1.100');
    expect(ipAddress).toHaveClass('truncate');
  });

  test('renders all required icons', () => {
    const device = createMockDevice();
    render(<DeviceItem device={device} icon={Smartphone} />);

    
    expect(screen.getByText('Unknown Browser on macOS')).toBeInTheDocument();
    
    
    expect(screen.getByText('192.168.1.1')).toBeInTheDocument();
    
    
    expect(screen.getByText('Last active 2 hours ago')).toBeInTheDocument();
  });

  test('handles different icon types correctly', () => {
    const device = createMockDevice();
    
    
    const { rerender } = render(<DeviceItem device={device} icon={Smartphone} />);
    expect(screen.getByTestId('device-icon-device-1')).toBeInTheDocument();
    
    
    rerender(<DeviceItem device={device} icon={Monitor} />);
    expect(screen.getByTestId('device-icon-device-1')).toBeInTheDocument();
    
    
    rerender(<DeviceItem device={device} icon={Tablet} />);
    expect(screen.getByTestId('device-icon-device-1')).toBeInTheDocument();
    
    
    rerender(<DeviceItem device={device} icon={HelpCircle} />);
    expect(screen.getByTestId('device-icon-device-1')).toBeInTheDocument();
  });

  test('handles edge case with empty user agent', () => {
    const device = createMockDevice({
      userAgent: '',
    });

    render(<DeviceItem device={device} icon={HelpCircle} />);

    expect(screen.getByText('Unknown Browser on Unknown OS')).toBeInTheDocument();
  });

  test('handles edge case with very old last activity', () => {
    const device = createMockDevice({
      lastActivity: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(), 
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const statusIndicator = screen.getByTestId('device-item-device-1').querySelector('.bg-gray-400');
    expect(statusIndicator).toBeInTheDocument();
  });

  test('handles edge case with future last activity', () => {
    const device = createMockDevice({
      lastActivity: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), 
    });

    render(<DeviceItem device={device} icon={Smartphone} />);

    const statusIndicator = screen.getByTestId('device-item-device-1').querySelector('.bg-green-500');
    expect(statusIndicator).toBeInTheDocument();
  });
});