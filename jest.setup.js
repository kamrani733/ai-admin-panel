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
  Home: (props) => React.createElement('svg', { ...props, 'data-testid': 'home-icon' })
}))
