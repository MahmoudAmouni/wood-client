"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { validationMessages } from "@/lib/validation/validators";
import type { CreateServiceInput, Service } from "@/lib/types";

interface ServiceFormProps {
  mode: "create" | "edit";
  service?: Service;
  isSubmitting: boolean;
  onSubmit: (input: CreateServiceInput) => void;
  onCancel: () => void;
}

export function ServiceForm({ mode, service, isSubmitting, onSubmit, onCancel }: ServiceFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateServiceInput>({
    defaultValues: service
      ? { title: service.title, description: service.description, imageUrl: service.imageUrl }
      : { title: "", description: "", imageUrl: "" },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5"
    >
      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title", { required: validationMessages.required })}
      />
      <TextArea
        label="Description"
        error={errors.description?.message}
        {...register("description", { required: validationMessages.required })}
      />
      <ImageUploader
        label="Image"
        value={watch("imageUrl") ?? ""}
        onChange={(url) => setValue("imageUrl", url, { shouldDirty: true })}
      />
      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : mode === "create" ? "Create Service" : "Save Changes"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
