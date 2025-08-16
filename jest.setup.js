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
  Search: (props) => React.createElement('svg', { ...props, 'data-testid': 'search-icon', 'data-lucide': 'search' }),
  Loader2: (props) => React.createElement('svg', { ...props, 'data-testid': 'loader-icon', 'data-lucide': 'loader-2' }),
  Home: (props) => React.createElement('svg', { ...props, 'data-testid': 'home-icon', 'data-lucide': 'home' }),
  Plus: (props) => React.createElement('svg', { ...props, 'data-testid': 'plus-icon', 'data-lucide': 'plus' }),
  RefreshCw: (props) => React.createElement('svg', { ...props, 'data-testid': 'refresh-icon', 'data-lucide': 'refresh-cw' }),
  Grid: (props) => React.createElement('svg', { ...props, 'data-testid': 'grid-icon', 'data-lucide': 'grid' }),
  List: (props) => React.createElement('svg', { ...props, 'data-testid': 'list-icon', 'data-lucide': 'list' }),
  Filter: (props) => React.createElement('svg', { ...props, 'data-testid': 'filter-icon', 'data-lucide': 'filter' }),
  ArrowLeft: (props) => React.createElement('svg', { ...props, 'data-testid': 'arrow-left-icon', 'data-lucide': 'arrow-left' }),
  Edit: (props) => React.createElement('svg', { ...props, 'data-testid': 'edit-icon', 'data-lucide': 'edit' }),
  Trash2: (props) => React.createElement('svg', { ...props, 'data-testid': 'trash-icon', 'data-lucide': 'trash-2' }),
  Copy: (props) => React.createElement('svg', { ...props, 'data-testid': 'copy-icon', 'data-lucide': 'copy' }),
  Eye: (props) => React.createElement('svg', { ...props, 'data-testid': 'eye-icon', 'data-lucide': 'eye' }),
  EyeOff: (props) => React.createElement('svg', { ...props, 'data-testid': 'eye-off-icon', 'data-lucide': 'eye-off' }),
  Calendar: (props) => React.createElement('svg', { ...props, 'data-testid': 'calendar-icon', 'data-lucide': 'calendar' }),
  Network: (props) => React.createElement('svg', { ...props, 'data-testid': 'network-icon', 'data-lucide': 'network' }),
  Wallet: (props) => React.createElement('svg', { ...props, 'data-testid': 'wallet-icon', 'data-lucide': 'wallet' }),
  ExternalLink: (props) => React.createElement('svg', { ...props, 'data-testid': 'external-link-icon', 'data-lucide': 'external-link' }),
  Smartphone: (props) => React.createElement('svg', { ...props, 'data-testid': 'smartphone-icon', 'data-lucide': 'smartphone' }),
  Monitor: (props) => React.createElement('svg', { ...props, 'data-testid': 'monitor-icon', 'data-lucide': 'monitor' }),
  Tablet: (props) => React.createElement('svg', { ...props, 'data-testid': 'tablet-icon', 'data-lucide': 'tablet' }),
  HelpCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'help-circle-icon', 'data-lucide': 'help-circle' }),
  Wifi: (props) => React.createElement('svg', { ...props, 'data-testid': 'wifi-icon', 'data-lucide': 'wifi' }),
  WifiOff: (props) => React.createElement('svg', { ...props, 'data-testid': 'wifi-off-icon', 'data-lucide': 'wifi-off' }),
  MapPin: (props) => React.createElement('svg', { ...props, 'data-testid': 'map-pin-icon', 'data-lucide': 'map-pin' }),
  Clock: (props) => React.createElement('svg', { ...props, 'data-testid': 'clock-icon', 'data-lucide': 'clock' }),
  ChevronLeft: (props) => React.createElement('svg', { ...props, 'data-testid': 'chevron-left-icon', 'data-lucide': 'chevron-left' }),
  ChevronRight: (props) => React.createElement('svg', { ...props, 'data-testid': 'chevron-right-icon', 'data-lucide': 'chevron-right' }),
  MoreHorizontal: (props) => React.createElement('svg', { ...props, 'data-testid': 'more-horizontal-icon', 'data-lucide': 'more-horizontal' }),
  Activity: (props) => React.createElement('svg', { ...props, 'data-testid': 'activity-icon', 'data-lucide': 'activity' }),
  TrendingUp: (props) => React.createElement('svg', { ...props, 'data-testid': 'trending-up-icon', 'data-lucide': 'trending-up' }),
  DollarSign: (props) => React.createElement('svg', { ...props, 'data-testid': 'dollar-sign-icon', 'data-lucide': 'dollar-sign' }),
  CheckCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'check-circle-icon', 'data-lucide': 'check-circle' }),
  XCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'x-circle-icon', 'data-lucide': 'x-circle' }),
  ShieldOff: (props) => React.createElement('svg', { ...props, 'data-testid': 'shield-off-icon', 'data-lucide': 'shield-off' }),
  Shield: (props) => React.createElement('svg', { ...props, 'data-testid': 'shield-icon', 'data-lucide': 'shield' }),
  User: (props) => React.createElement('svg', { ...props, 'data-testid': 'user-icon', 'data-lucide': 'user' }),
  Mail: (props) => React.createElement('svg', { ...props, 'data-testid': 'mail-icon', 'data-lucide': 'mail' }),
  Phone: (props) => React.createElement('svg', { ...props, 'data-testid': 'phone-icon', 'data-lucide': 'phone' }),
  Hash: (props) => React.createElement('svg', { ...props, 'data-testid': 'hash-icon', 'data-lucide': 'hash' }),
  Globe: (props) => React.createElement('svg', { ...props, 'data-testid': 'globe-icon', 'data-lucide': 'globe' }),
  FileText: (props) => React.createElement('svg', { ...props, 'data-testid': 'file-text-icon', 'data-lucide': 'file-text' }),
  Users: (props) => React.createElement('svg', { ...props, 'data-testid': 'users-icon', 'data-lucide': 'users' }),
  AlertCircle: (props) => React.createElement('svg', { ...props, 'data-testid': 'alert-circle-icon', 'data-lucide': 'alert-circle' }),
  LucideIcon: (props) => React.createElement('svg', { ...props, 'data-testid': 'lucide-icon', 'data-lucide': 'lucide-icon' })
}))
