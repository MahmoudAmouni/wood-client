"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useProducts } from "@/hooks/useProducts";
import type { CreateProductInput, Product } from "@/lib/types";
import { ProductForm } from "./ProductForm";

export function ProductsManager() {
  const { state, create, update, remove } = useProducts();
  const { showToast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreate(input: CreateProductInput) {
    setIsSubmitting(true);
    try {
      await create(input);
      setIsCreating(false);
      showToast("Product created");
    } catch {
      showToast("Failed to create product", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdate(input: CreateProductInput) {
    if (!editingProduct) return;
    setIsSubmitting(true);
    try {
      await update(editingProduct.id, input);
      setEditingProduct(null);
      showToast("Product updated");
    } catch {
      showToast("Failed to update product", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!deletingId) return;
    try {
      await remove(deletingId);
      showToast("Product deleted");
    } catch {
      showToast("Failed to delete product", "error");
    } finally {
      setDeletingId(null);
    }
  }

  const products = state.status === "success" ? state.data : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-wood-800">Products</h1>
        {!isCreating && <Button onClick={() => setIsCreating(true)}>New Product</Button>}
      </div>

      {isCreating && (
        <ProductForm
          mode="create"
          isSubmitting={isSubmitting}
          onSubmit={handleCreate}
          onCancel={() => setIsCreating(false)}
        />
      )}

      {state.status === "loading" && <p className="text-ink-400">Loading products...</p>}
      {state.status === "error" && <p className="text-error-500">{state.error}</p>}
      {state.status === "success" && products.length === 0 && !isCreating && (
        <p className="text-ink-400">No products yet. Create your first one.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((product) =>
          editingProduct?.id === product.id ? (
            <ProductForm
              key={product.id}
              mode="edit"
              product={product}
              isSubmitting={isSubmitting}
              onSubmit={handleUpdate}
              onCancel={() => setEditingProduct(null)}
            />
          ) : (
            <div
              key={product.id}
              className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5"
            >
              <div className="relative h-32 overflow-hidden rounded-md bg-wood-100">
                {product.images[0] && (
                  <Image
                    src={product.images[0].url}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <span className="text-xs font-medium uppercase tracking-wide text-ember-600">
                {product.woodType}
              </span>
              <h3 className="font-display text-base font-semibold text-ink-900">
                {product.name}
              </h3>
              <p className="text-sm text-ink-600">{product.description}</p>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setEditingProduct(product)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => setDeletingId(product.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ),
        )}
      </div>

      <ConfirmDialog
        open={deletingId !== null}
        title="Delete this product?"
        description="This will also delete all of its images. This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
}
