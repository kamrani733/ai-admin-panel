export interface Plan {
  id: string;
  title: string;
  description: string;
  features: string[];
  duration: number;
  price: number;
  chatLimit: number;
  vat: number;
  deleted?: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
};

export type UpdatePlanData = Partial<Omit<Plan, 'id' | 'deleted' | 'deletedAt' | 'createdAt' | 'updatedAt'>>;

export type EditPlanParams = {
  id: string;
  data: UpdatePlanData;
};

export type CreatePlanData = Omit<Plan, 'id' | 'deleted' | 'deletedAt' | 'createdAt' | 'updatedAt'>;
