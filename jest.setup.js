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
  ExternalLink: (props) => React.createElement('svg', { ...props, 'data-testid': 'external-link-icon', 'data-lucide': 'external-link' })
}))
