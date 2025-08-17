import { APIResponse } from './common.types';

export interface AdminData {
  id: string;
  username: string;
  password: string;
  refreshToken: string;
  createdAt: string;
}

export type AdminResponse = APIResponse<AdminData[]>;
export type SingleAdminResponse = APIResponse<AdminData>;

export interface CreateAdminRequest {
  username: string;
  password: string;
}

export interface UpdateAdminRequest {
  username: string;
  password: string;
}

export type DeleteAdminResponse = APIResponse<null>;

export type AdminViewMode = 'grid' | 'table';

export interface AdminCardProps {
  admin: AdminData;
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
}

export interface AdminTableProps {
  admins: AdminData[];
  onDelete?: (admin: AdminData) => void;
  onViewDetails?: (admin: AdminData) => void;
}

export interface AdminFilters {
  search: string;
}