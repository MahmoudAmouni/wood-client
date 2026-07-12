"use client";

import { DndContext, closestCenter } from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useRef } from "react";
import { useProductImages } from "@/hooks/useProductImages";
import type { ProductImage } from "@/lib/types";
import { SortableImageItem } from "./SortableImageItem";

interface ProductImagesGridProps {
  productId: string;
  initialImages: ProductImage[];
}

export function ProductImagesGrid({ productId, initialImages }: ProductImagesGridProps) {
  const { images, upload, reorder, remove } = useProductImages(productId, initialImages);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }
    const oldIndex = images.findIndex((image) => image.id === active.id);
    const newIndex = images.findIndex((image) => image.id === over.id);
    const reordered = arrayMove(images, oldIndex, newIndex);
    reorder(reordered.map((image) => image.id));
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length > 0) {
      upload(files);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium text-ink-900">Images</span>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={images.map((image) => image.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {images.map((image) => (
              <SortableImageItem key={image.id} image={image} onRemove={remove} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFileChange}
        className="text-xs text-ink-600"
      />
    </div>
  );
}
