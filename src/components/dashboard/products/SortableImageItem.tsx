"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { ProductImage } from "@/lib/types";

interface SortableImageItemProps {
  image: ProductImage;
  onRemove: (imageId: string) => void;
}

export function SortableImageItem({ image, onRemove }: SortableImageItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: image.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative flex flex-col gap-2 rounded-md border border-border-subtle bg-cream-50 p-2"
    >
      <div
        {...attributes}
        {...listeners}
        className="relative h-24 w-full cursor-grab overflow-hidden rounded-md active:cursor-grabbing"
      >
        <Image src={image.url} alt="" fill className="object-cover" />
      </div>
      <Button
        type="button"
        variant="danger"
        onClick={() => onRemove(image.id)}
        className="w-full text-xs"
      >
        Remove
      </Button>
    </div>
  );
}
