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

export interface Planfeatures {
  id?: string;
  description: string;
  enabled?: boolean;
}
