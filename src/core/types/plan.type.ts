import { APIResponse } from './common.types';

export interface Plan {
  id: string;
  title: string;
  description: string;
  features: string[];
  duration: number;
  price: number;
  chatLimit: number;
  vat: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePlanData {
  title: string;
  description: string;
  features: string[];
  duration: number;
  price: number;
  chatLimit: number;
  vat: number;
}

export type PlanFormData = CreatePlanData;

export interface Planfeatures {
  id?: string;
  description: string;
  enabled?: boolean;
}

export interface EditPlanParams {
  id: string;
  data: Partial<CreatePlanData>;
}

export interface PlanMutationCallbacks<
  TData = Plan,
  TError = Error,
  TVariables = CreatePlanData
> {
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: TError, variables: TVariables) => void;
  onSettled?: (
    data: TData | undefined,
    error: TError | null,
    variables: TVariables
  ) => void;
  onMutate?: (variables: TVariables) => void | Promise<unknown>;
}

export type PlanResponse = APIResponse<Plan>;

export type UpdatePlanRequest = Partial<CreatePlanData>;

export interface UpdatePlanParams {
  id: string;
}

export interface UpdatePlanAPI {
  params: UpdatePlanParams;
  body: CreatePlanData;
}
