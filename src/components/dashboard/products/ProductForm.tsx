"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { validationMessages } from "@/lib/validation/validators";
import type { CreateProductInput, Product } from "@/lib/types";
import { ProductImagesGrid } from "./ProductImagesGrid";

interface ProductFormProps {
  mode: "create" | "edit";
  product?: Product;
  isSubmitting: boolean;
  onSubmit: (input: CreateProductInput) => void;
  onCancel: () => void;
}

export function ProductForm({ mode, product, isSubmitting, onSubmit, onCancel }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInput>({
    defaultValues: product
      ? { name: product.name, woodType: product.woodType, description: product.description }
      : { name: "", woodType: "", description: "" },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5"
    >
      <Input
        label="Name"
        error={errors.name?.message}
        {...register("name", { required: validationMessages.required })}
      />
      <Input
        label="Wood Type"
        error={errors.woodType?.message}
        {...register("woodType", { required: validationMessages.required })}
      />
      <TextArea
        label="Description"
        error={errors.description?.message}
        {...register("description", { required: validationMessages.required })}
      />

      {mode === "edit" && product && (
        <ProductImagesGrid productId={product.id} initialImages={product.images} />
      )}
      {mode === "create" && (
        <p className="text-xs text-ink-400">Save the product first, then add images.</p>
      )}

      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : mode === "create" ? "Create Product" : "Save Changes"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
