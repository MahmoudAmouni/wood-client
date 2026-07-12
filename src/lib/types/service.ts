export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  order: number;
}

export interface CreateServiceInput {
  title: string;
  description: string;
  imageUrl: string;
}

export interface UpdateServiceInput {
  title?: string;
  description?: string;
  imageUrl?: string;
}
