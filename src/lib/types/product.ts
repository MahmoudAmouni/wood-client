export interface ProductImage {
  id: string;
  url: string;
  order: number;
  productId: string;
}

export interface Product {
  id: string;
  name: string;
  woodType: string;
  description: string;
  order: number;
  images: ProductImage[];
}

export interface CreateProductInput {
  name: string;
  woodType: string;
  description: string;
}

export interface UpdateProductInput {
  name?: string;
  woodType?: string;
  description?: string;
}
