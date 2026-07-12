"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { useToast } from "@/components/ui/Toast";
import { useUpdateTextSection } from "@/hooks/useUpdateTextSection";
import { validationMessages } from "@/lib/validation/validators";
import type { TextSection, UpdateTextSectionInput } from "@/lib/types";

interface TextSectionCardProps {
  textSection: TextSection;
}

export function TextSectionCard({ textSection }: TextSectionCardProps) {
  const { state, updateTextSection } = useUpdateTextSection();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateTextSectionInput>({
    defaultValues: {
      title: textSection.title,
      body: textSection.body,
      order: textSection.order,
    },
  });

  async function onSubmit(data: UpdateTextSectionInput) {
    const result = await updateTextSection(textSection.id, data);
    showToast(result ? "Text section updated" : "Failed to update text section", result ? "success" : "error");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-cream-50 p-5">
      <h3 className="font-display text-base font-semibold text-wood-800">
        {textSection.key}
      </h3>
      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title", { required: validationMessages.required })}
      />
      <TextArea
        label="Body"
        error={errors.body?.message}
        {...register("body", { required: validationMessages.required })}
      />
      <Button type="submit" disabled={state.status === "loading"} className="self-start">
        {state.status === "loading" ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}
