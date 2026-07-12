"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import * as uploadsApi from "@/lib/api/uploads.api";
import { ApiError } from "@/lib/http/client";
import { useToast } from "./Toast";

interface ImageUploaderProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploader({ label, value, onChange }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setIsUploading(true);
    try {
      const { url } = await uploadsApi.upload(file);
      onChange(url);
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Image upload failed";
      showToast(message, "error");
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="flex flex-col gap-2 text-sm">
      {label && <span className="font-medium text-ink-900">{label}</span>}
      {value && (
        <div className="relative h-32 w-48 overflow-hidden rounded-md border border-border-subtle">
          <Image src={value} alt="" fill className="object-cover" />
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={isUploading}
        onChange={handleFileChange}
        className="text-xs text-ink-600"
      />
      {isUploading && <span className="text-xs text-ink-400">Uploading...</span>}
    </div>
  );
}
