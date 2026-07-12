"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { useToast } from "@/components/ui/Toast";
import { useUpdateBanner } from "@/hooks/useUpdateBanner";
import { validationMessages } from "@/lib/validation/validators";
import type { Banner, UpdateBannerInput } from "@/lib/types";

interface BannerCardProps {
  banner: Banner;
}

export function BannerCard({ banner }: BannerCardProps) {
  const { state, updateBanner } = useUpdateBanner();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<UpdateBannerInput>({
    defaultValues: {
      title: banner.title,
      text: banner.text,
      imageUrl: banner.imageUrl,
      order: banner.order,
      isActive: banner.isActive,
    },
  });

  async function onSubmit(data: UpdateBannerInput) {
    const result = await updateBanner(banner.id, data);
    showToast(result ? "Banner updated" : "Failed to update banner", result ? "success" : "error");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-semibold text-wood-800">Banner</h3>
        <label className="flex items-center gap-2 text-sm text-ink-600">
          <input type="checkbox" {...register("isActive")} />
          Active
        </label>
      </div>
      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title", { required: validationMessages.required })}
      />
      <TextArea
        label="Text"
        error={errors.text?.message}
        {...register("text", { required: validationMessages.required })}
      />
      <ImageUploader
        label="Banner Image"
        value={watch("imageUrl") ?? ""}
        onChange={(url) => setValue("imageUrl", url, { shouldDirty: true })}
      />
      <Button type="submit" disabled={state.status === "loading"} className="self-start">
        {state.status === "loading" ? "Saving..." : "Save Banner"}
      </Button>
    </form>
  );
}
