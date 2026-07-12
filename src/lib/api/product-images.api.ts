import { httpClient } from "@/lib/http/client";
import type { ProductImage } from "@/lib/types";

export function upload(productId: string, files: File[]): Promise<ProductImage[]> {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  return httpClient<ProductImage[]>(`/products/${productId}/images`, {
    method: "POST",
    body: formData,
  });
}

export function reorder(productId: string, imageIds: string[]): Promise<ProductImage[]> {
  return httpClient<ProductImage[]>(`/products/${productId}/images/reorder`, {
    method: "PATCH",
    body: { imageIds },
  });
}

export function remove(imageId: string): Promise<void> {
  return httpClient<void>(`/product-images/${imageId}`, {
    method: "DELETE",
  });
}
