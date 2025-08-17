export interface APIResponse<T = unknown> {
  success: boolean;
  data: T | null;
  message: string;
  code: number;
}

export interface PaginatedAPIResponse<T = unknown> extends APIResponse<T[]> {
  pagination?: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}
