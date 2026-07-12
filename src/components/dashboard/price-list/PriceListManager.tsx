"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { usePriceList } from "@/hooks/usePriceList";
import type { CreatePriceListItemInput, PriceListItem } from "@/lib/types";
import { PriceListForm } from "./PriceListForm";

export function PriceListManager() {
  const { state, create, update, remove } = usePriceList();
  const { showToast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [editingItem, setEditingItem] = useState<PriceListItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreate(input: CreatePriceListItemInput) {
    setIsSubmitting(true);
    try {
      await create(input);
      setIsCreating(false);
      showToast("Price list row created");
    } catch {
      showToast("Failed to create row", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdate(input: CreatePriceListItemInput) {
    if (!editingItem) return;
    setIsSubmitting(true);
    try {
      await update(editingItem.id, input);
      setEditingItem(null);
      showToast("Price list row updated");
    } catch {
      showToast("Failed to update row", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!deletingId) return;
    try {
      await remove(deletingId);
      showToast("Price list row deleted");
    } catch {
      showToast("Failed to delete row", "error");
    } finally {
      setDeletingId(null);
    }
  }

  const items = state.status === "success" ? state.data : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-wood-800">Price List</h1>
        {!isCreating && <Button onClick={() => setIsCreating(true)}>New Row</Button>}
      </div>

      {isCreating && (
        <PriceListForm
          mode="create"
          isSubmitting={isSubmitting}
          onSubmit={handleCreate}
          onCancel={() => setIsCreating(false)}
        />
      )}

      {state.status === "loading" && <p className="text-ink-400">Loading price list...</p>}
      {state.status === "error" && <p className="text-error-500">{state.error}</p>}
      {state.status === "success" && items.length === 0 && !isCreating && (
        <p className="text-ink-400">No price list rows yet. Create your first one.</p>
      )}

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-cream-50">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream-100 text-xs uppercase tracking-wide text-ink-600">
            <tr>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Length</th>
              <th className="px-4 py-3">Width</th>
              <th className="px-4 py-3">Thickness</th>
              <th className="px-4 py-3">Volume m3</th>
              <th className="px-4 py-3">Price/m3</th>
              <th className="px-4 py-3">Price/piece</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-border-subtle">
                <td className="px-4 py-2.5 font-medium text-ink-900">{item.category}</td>
                <td className="px-4 py-2.5">{item.length}</td>
                <td className="px-4 py-2.5">{item.width}</td>
                <td className="px-4 py-2.5">{item.thickness}</td>
                <td className="px-4 py-2.5">{item.volumeM3}</td>
                <td className="px-4 py-2.5">{item.pricePerM3}</td>
                <td className="px-4 py-2.5">{item.pricePerPiece}</td>
                <td className="flex gap-2 px-4 py-2.5">
                  <Button variant="secondary" onClick={() => setEditingItem(item)}>
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => setDeletingId(item.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingItem && (
        <PriceListForm
          mode="edit"
          item={editingItem}
          isSubmitting={isSubmitting}
          onSubmit={handleUpdate}
          onCancel={() => setEditingItem(null)}
        />
      )}

      <ConfirmDialog
        open={deletingId !== null}
        title="Delete this price list row?"
        description="This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
}
