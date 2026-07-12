"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { validationMessages } from "@/lib/validation/validators";
import type { CreatePriceListItemInput, PriceListItem } from "@/lib/types";

interface PriceListFormProps {
  mode: "create" | "edit";
  item?: PriceListItem;
  isSubmitting: boolean;
  onSubmit: (input: CreatePriceListItemInput) => void;
  onCancel: () => void;
}

export function PriceListForm({ mode, item, isSubmitting, onSubmit, onCancel }: PriceListFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePriceListItemInput>({
    defaultValues: item
      ? {
          category: item.category,
          length: item.length,
          width: item.width,
          thickness: item.thickness,
          volumeM3: item.volumeM3,
          pricePerM3: item.pricePerM3,
          pricePerPiece: item.pricePerPiece,
        }
      : {
          category: "",
          length: 0,
          width: 0,
          thickness: 0,
          volumeM3: 0,
          pricePerM3: 0,
          pricePerPiece: 0,
        },
  });

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmit({
        ...data,
        length: Number(data.length),
        width: Number(data.width),
        thickness: Number(data.thickness),
        volumeM3: Number(data.volumeM3),
        pricePerM3: Number(data.pricePerM3),
        pricePerPiece: Number(data.pricePerPiece),
      }))}
      className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5"
    >
      <Input
        label="Category"
        error={errors.category?.message}
        {...register("category", { required: validationMessages.required })}
      />
      <div className="grid grid-cols-3 gap-3">
        <Input
          label="Length (mm)"
          type="number"
          error={errors.length?.message}
          {...register("length", { required: validationMessages.required, valueAsNumber: true })}
        />
        <Input
          label="Width (mm)"
          type="number"
          error={errors.width?.message}
          {...register("width", { required: validationMessages.required, valueAsNumber: true })}
        />
        <Input
          label="Thickness (mm)"
          type="number"
          error={errors.thickness?.message}
          {...register("thickness", { required: validationMessages.required, valueAsNumber: true })}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Input
          label="Volume (m3)"
          type="number"
          step="0.0001"
          error={errors.volumeM3?.message}
          {...register("volumeM3", { required: validationMessages.required, valueAsNumber: true })}
        />
        <Input
          label="Price/m3 (CZK)"
          type="number"
          error={errors.pricePerM3?.message}
          {...register("pricePerM3", { required: validationMessages.required, valueAsNumber: true })}
        />
        <Input
          label="Price/piece (CZK)"
          type="number"
          step="0.01"
          error={errors.pricePerPiece?.message}
          {...register("pricePerPiece", { required: validationMessages.required, valueAsNumber: true })}
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : mode === "create" ? "Create Row" : "Save Changes"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
