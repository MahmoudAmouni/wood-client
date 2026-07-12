"use client";

import { useState } from "react";
import * as productImagesApi from "@/lib/api/product-images.api";
import { ApiError } from "@/lib/http/client";
import type { ProductImage } from "@/lib/types";
import { useToast } from "@/components/ui/Toast";

export function useProductImages(productId: string, initialImages: ProductImage[]) {
  const [images, setImages] = useState<ProductImage[]>(initialImages);
  const [isReordering, setIsReordering] = useState(false);
  const { showToast } = useToast();

  async function reorder(imageIds: string[]) {
    const previous = images;
    const byId = new Map(previous.map((image) => [image.id, image]));
    const optimistic = imageIds.map((id, order) => ({ ...byId.get(id)!, order }));

    setImages(optimistic);
    setIsReordering(true);
    try {
      const updated = await productImagesApi.reorder(productId, imageIds);
      setImages(updated);
    } catch (error) {
      setImages(previous);
      const message = error instanceof ApiError ? error.message : "Failed to reorder images";
      showToast(message, "error");
    } finally {
      setIsReordering(false);
    }
  }

  async function upload(files: File[]) {
    try {
      const created = await productImagesApi.upload(productId, files);
      setImages((current) => [...current, ...created]);
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Failed to upload images";
      showToast(message, "error");
    }
  }

  async function remove(imageId: string) {
    const previous = images;
    setImages((current) => current.filter((image) => image.id !== imageId));
    try {
      await productImagesApi.remove(imageId);
    } catch (error) {
      setImages(previous);
      const message = error instanceof ApiError ? error.message : "Failed to delete image";
      showToast(message, "error");
    }
  }

  return { images, isReordering, reorder, upload, remove };
}
