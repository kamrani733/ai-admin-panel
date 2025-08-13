import '@testing-library/jest-dom'
import React from 'react'

// Make React available globally
global.React = React

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn()
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/'
}))

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props) => {
    return React.createElement('img', props)
  }
}))

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Search: (props) => React.createElement('svg', { ...props, 'data-testid': 'search-icon' }),
  Loader2: (props) => React.createElement('svg', { ...props, 'data-testid': 'loader-icon' }),
  Home: (props) => React.createElement('svg', { ...props, 'data-testid': 'home-icon' }),
  Smartphone: (props) => React.createElement('svg', { ...props, 'data-testid': 'smartphone-icon' }),
  Monitor: (props) => React.createElement('svg', { ...props, 'data-testid': 'monitor-icon' }),
  Tablet: (props) => React.createElement('svg', { ...props, 'data-testid': 'tablet-icon' }),
  HelpCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'help-circle-icon' }),
  Wifi: (props) => React.createElement('svg', { ...props, 'data-testid': 'wifi-icon' }),
  WifiOff: (props) => React.createElement('svg', { ...props, 'data-testid': 'wifi-off-icon' }),
  MapPin: (props) => React.createElement('svg', { ...props, 'data-testid': 'map-pin-icon' }),
  Clock: (props) => React.createElement('svg', { ...props, 'data-testid': 'clock-icon' }),
  ChevronLeft: (props) => React.createElement('svg', { ...props, 'data-testid': 'chevron-left-icon' }),
  ChevronRight: (props) => React.createElement('svg', { ...props, 'data-testid': 'chevron-right-icon' }),
  MoreHorizontal: (props) => React.createElement('svg', { ...props, 'data-testid': 'more-horizontal-icon' }),
  Activity: (props) => React.createElement('svg', { ...props, 'data-testid': 'activity-icon' }),
  Calendar: (props) => React.createElement('svg', { ...props, 'data-testid': 'calendar-icon' }),
  TrendingUp: (props) => React.createElement('svg', { ...props, 'data-testid': 'trending-up-icon' }),
  DollarSign: (props) => React.createElement('svg', { ...props, 'data-testid': 'dollar-sign-icon' }),
  CheckCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'check-circle-icon' }),
  XCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'x-circle-icon' }),
  ShieldOff: (props) => React.createElement('svg', { ...props, 'data-testid': 'shield-off-icon' }),
  ArrowLeft: (props) => React.createElement('svg', { ...props, 'data-testid': 'arrow-left-icon' }),
  Shield: (props) => React.createElement('svg', { ...props, 'data-testid': 'shield-icon' }),
  User: (props) => React.createElement('svg', { ...props, 'data-testid': 'user-icon' }),
  Mail: (props) => React.createElement('svg', { ...props, 'data-testid': 'mail-icon' }),
  Eye: (props) => React.createElement('svg', { ...props, 'data-testid': 'eye-icon' }),
  Phone: (props) => React.createElement('svg', { ...props, 'data-testid': 'phone-icon' }),
  Hash: (props) => React.createElement('svg', { ...props, 'data-testid': 'hash-icon' }),
  Globe: (props) => React.createElement('svg', { ...props, 'data-testid': 'globe-icon' }),
  FileText: (props) => React.createElement('svg', { ...props, 'data-testid': 'file-text-icon' }),
  Users: (props) => React.createElement('svg', { ...props, 'data-testid': 'users-icon' }),
  AlertCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'alert-circle-icon' }),
  RefreshCw: (props) => React.createElement('svg', { ...props, 'data-testid': 'refresh-cw-icon' }),
  Grid: (props) => React.createElement('svg', { ...props, 'data-testid': 'grid-icon' }),
  List: (props) => React.createElement('svg', { ...props, 'data-testid': 'list-icon' }),
  LucideIcon: (props) => React.createElement('svg', { ...props, 'data-testid': 'lucide-icon' })
}))
