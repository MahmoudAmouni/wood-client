"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { useToast } from "@/components/ui/Toast";
import { useUpdateHero } from "@/hooks/useUpdateHero";
import { validationMessages } from "@/lib/validation/validators";
import type { Hero, UpdateHeroInput } from "@/lib/types";

interface HeroFormProps {
  hero: Hero;
}

export function HeroForm({ hero }: HeroFormProps) {
  const { state, updateHero } = useUpdateHero();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<UpdateHeroInput>({
    defaultValues: {
      title: hero.title,
      subtitle: hero.subtitle,
      ctaText: hero.ctaText,
      ctaLink: hero.ctaLink,
      imageUrl: hero.imageUrl,
    },
  });

  async function onSubmit(data: UpdateHeroInput) {
    const result = await updateHero(data);
    showToast(result ? "Hero section updated" : state.status === "error" ? state.error : "Failed to update hero", result ? "success" : "error");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 rounded-lg border border-border-subtle bg-cream-50 p-5">
      <h2 className="font-display text-lg font-semibold text-wood-800">Hero Section</h2>
      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title", { required: validationMessages.required })}
      />
      <TextArea
        label="Subtitle"
        error={errors.subtitle?.message}
        {...register("subtitle", { required: validationMessages.required })}
      />
      <Input
        label="CTA Text"
        error={errors.ctaText?.message}
        {...register("ctaText", { required: validationMessages.required })}
      />
      <Input
        label="CTA Link"
        error={errors.ctaLink?.message}
        {...register("ctaLink", { required: validationMessages.required })}
      />
      <ImageUploader
        label="Hero Image"
        value={watch("imageUrl") ?? ""}
        onChange={(url) => setValue("imageUrl", url, { shouldDirty: true })}
      />
      <Button type="submit" disabled={state.status === "loading"} className="self-start">
        {state.status === "loading" ? "Saving..." : "Save Hero"}
      </Button>
    </form>
  );
}
