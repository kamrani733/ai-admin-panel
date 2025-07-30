export interface Prompt {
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

export interface CreatePromptData {
  title: string;
  description: string;
  features: string[];
  duration: number;
  price: number;
  chatLimit: number;
  vat: number;
}

export type PromptFormData = CreatePromptData;

export interface Promptfeatures {
  id?: string;
  description: string;
  enabled?: boolean;
}

export interface EditPromptParams {
  id: string;
  data: Partial<CreatePromptData>;
}

export interface MutationCallbacks<
  TData = Prompt,
  TError = Error,
  TVariables = CreatePromptData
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

export interface ApiResponse<T = Prompt> {
  success: boolean;
  data?: T;
  message?: string;
  code?: number;
}

export interface PromptResponse extends ApiResponse<Prompt> {
  success: boolean;
  data?: Prompt;
  message?: string;
  code?: number;
}

export type UpdatePromptRequest = Partial<CreatePromptData>;

export interface UpdatePromptParams {
  id: string;
}

export interface UpdatePromptAPI {
  params: UpdatePromptParams;
  body: CreatePromptData;
}
