export interface DeviceData {
  id: string;
  deviceName: string;
  ipAddress: string;
  userAgent: string;
  lastActivity: string;
  token: string;
}

export interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  country: string | null;
  city: string | null;
  postalCode: string | null;
  language: string | null;
  tradeMethod: string | null;
  timeframe: string | null;
  tradeLevel: string | null;
  taxId: string | null;
  signupMethod: number;
  accountVerified: boolean;
  blocked: boolean;
  createdAt: string;
  updatedAt: string;
  activePlan: Record<string, unknown> | null;
  devices: DeviceData[];
  isBlocked: boolean;
}

export interface UserResponse {
  success: boolean;
  data: {
    items: UserData[];
    meta: {
      totalItems: number;
      itemsPerPage: number;
      totalPages: number;
      currentPage: number;
    };
  };
  message: string;
  code: number;
}

export interface SingleUserResponse {
  success: boolean;
  data: UserData;
  message: string;
  code: number;
}

export interface UserFilters {
  search: string;
  accountVerified: string; // 'all' | 'verified' | 'unverified'
  isBlocked: string; // 'all' | 'blocked' | 'active'
}

export interface UserCardProps {
  user: UserData;
  onBlock?: (user: UserData) => void;
  onUnblock?: (user: UserData) => void;
  onViewDetails?: (user: UserData) => void;
}

export interface UserTableProps {
  users: UserData[];
  onBlock?: (user: UserData) => void;
  onUnblock?: (user: UserData) => void;
  onViewDetails?: (user: UserData) => void;
}

export type ViewMode = "grid" | "table";

export interface BlockUserResponse {
  success: boolean;
  message: string;
  code: number;
}
