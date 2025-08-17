
export interface Prompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  parameters: Parameter[];
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}


export interface Parameter {
  name: string;
  type: number;
  description: string;
  required: boolean;
}


export interface CreatePromptData {
  title: string;
  description: string;
  prompt: string;
  parameters: Parameter[];
  visible: boolean;
}


export type PromptFormData = CreatePromptData;


export interface UpdatePromptData {
  title?: string;
  description?: string;
  prompt?: string;
  parameters?: Parameter[];
  visible?: boolean;
}


export interface EditPromptParams {
  id: string;
  data: UpdatePromptData;
}


export interface ApiResponse<T = Prompt | Prompt[]> {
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


export interface PromptsResponse extends ApiResponse<Prompt[]> {
  success: boolean;
  data?: Prompt[];
  message?: string;
  code?: number;
}


export interface MutationCallbacks<
  TData = Prompt,
  TError = Error,
  TVariables = CreatePromptData | UpdatePromptData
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


export interface UpdatePromptParams {
  id: string;
}


export interface UpdatePromptAPI {
  params: UpdatePromptParams;
  body: UpdatePromptData;
}