
export interface Plan {
  id: string;
  planId: string;
  planTitle: string;
  planDescription: string;
  expireAt: string;
  chatLimit: number;
  chatUsed: number;
  deleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
