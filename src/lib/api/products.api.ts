import { httpClient } from "@/lib/http/client";
import type { CreateProductInput, Product, UpdateProductInput } from "@/lib/types";

export function list(): Promise<Product[]> {
  return httpClient<Product[]>("/products", {
    next: { revalidate: 60 },
  });
}

export function get(id: string): Promise<Product> {
  return httpClient<Product>(`/products/${id}`, {
    next: { revalidate: 60 },
  });
}

export function create(input: CreateProductInput): Promise<Product> {
  return httpClient<Product>("/products", {
    method: "POST",
    body: input,
  });
}

export function update(id: string, input: UpdateProductInput): Promise<Product> {
  return httpClient<Product>(`/products/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function remove(id: string): Promise<void> {
  return httpClient<void>(`/products/${id}`, {
    method: "DELETE",
  });
}
