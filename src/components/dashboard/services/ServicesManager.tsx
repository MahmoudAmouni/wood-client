"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useServices } from "@/hooks/useServices";
import type { CreateServiceInput, Service } from "@/lib/types";
import { ServiceForm } from "./ServiceForm";

export function ServicesManager() {
  const { state, create, update, remove } = useServices();
  const { showToast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreate(input: CreateServiceInput) {
    setIsSubmitting(true);
    try {
      await create(input);
      setIsCreating(false);
      showToast("Service created");
    } catch {
      showToast("Failed to create service", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdate(input: CreateServiceInput) {
    if (!editingService) return;
    setIsSubmitting(true);
    try {
      await update(editingService.id, input);
      setEditingService(null);
      showToast("Service updated");
    } catch {
      showToast("Failed to update service", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!deletingId) return;
    try {
      await remove(deletingId);
      showToast("Service deleted");
    } catch {
      showToast("Failed to delete service", "error");
    } finally {
      setDeletingId(null);
    }
  }

  const services = state.status === "success" ? state.data : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-wood-800">Services</h1>
        {!isCreating && (
          <Button onClick={() => setIsCreating(true)}>New Service</Button>
        )}
      </div>

      {isCreating && (
        <ServiceForm
          mode="create"
          isSubmitting={isSubmitting}
          onSubmit={handleCreate}
          onCancel={() => setIsCreating(false)}
        />
      )}

      {state.status === "loading" && <p className="text-ink-400">Loading services...</p>}
      {state.status === "error" && <p className="text-error-500">{state.error}</p>}
      {state.status === "success" && services.length === 0 && !isCreating && (
        <p className="text-ink-400">No services yet. Create your first one.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) =>
          editingService?.id === service.id ? (
            <ServiceForm
              key={service.id}
              mode="edit"
              service={service}
              isSubmitting={isSubmitting}
              onSubmit={handleUpdate}
              onCancel={() => setEditingService(null)}
            />
          ) : (
            <div
              key={service.id}
              className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5"
            >
              <div className="relative h-32 overflow-hidden rounded-md">
                <Image src={service.imageUrl} alt={service.title} fill className="object-cover" />
              </div>
              <h3 className="font-display text-base font-semibold text-ink-900">
                {service.title}
              </h3>
              <p className="text-sm text-ink-600">{service.description}</p>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setEditingService(service)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => setDeletingId(service.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ),
        )}
      </div>

      <ConfirmDialog
        open={deletingId !== null}
        title="Delete this service?"
        description="This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
}
