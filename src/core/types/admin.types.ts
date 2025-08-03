export interface AdminData {
  id: string;
  username: string;
  password: string;
  refreshToken: string;
  createdAt: string;
}

export interface AdminResponse {
  success: boolean;
  data: AdminData[];
  message: string;
  code: number;
}

export interface SingleAdminResponse {
  success: boolean;
  data: AdminData;
  message: string;
  code: number;
}

export interface CreateAdminRequest {
  username: string;
  password: string;
}

export interface UpdateAdminRequest {
  username: string;
  password: string;
}

export interface DeleteAdminResponse {
  success: boolean;
  message: string;
  code: number;
}

export type ViewMode = 'grid' | 'table';

export interface AdminCardProps {
  admin: AdminData;
  onEdit?: (admin: AdminData) => void;
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
}

export interface AdminTableProps {
  admins: AdminData[];
  onEdit?: (admin: AdminData) => void;
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
}

export interface AdminFilters {
  search: string;
}