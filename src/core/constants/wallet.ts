// Network options for wallet creation
export const NETWORK_OPTIONS = [
  { value: "bitcoin", label: "Bitcoin" },
  { value: "ethereum", label: "Ethereum" },
  { value: "litecoin", label: "Litecoin" },
  { value: "dogecoin", label: "Dogecoin" },
  { value: "tron", label: "Tron" },
] as const;

// Network color mappings for UI
export const NETWORK_COLORS: Record<string, string> = {
  bitcoin: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
  ethereum: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
  litecoin: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  dogecoin: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
  tron: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  default: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
} as const;

// Helper function to get network color
export const getNetworkColor = (network: string): string => {
  return NETWORK_COLORS[network.toLowerCase()] || NETWORK_COLORS.default;
};

// Network types
export type NetworkType = typeof NETWORK_OPTIONS[number]['value'];