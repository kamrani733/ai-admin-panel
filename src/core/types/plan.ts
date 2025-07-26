export interface plan {
  id: string;
  title: string;
  text: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateplanData = {
  title: string;
  text: string;
};

export type UpdateplanData = {
  title?: string;
  text?: string;
};

export type planFormData = CreateplanData;

export type EditplanParams = {
  id: string;
  data: UpdateplanData;
};

export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 