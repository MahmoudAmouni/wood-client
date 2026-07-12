import { httpClient } from "@/lib/http/client";
import type { UploadResponse } from "@/lib/types";

export function upload(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  return httpClient<UploadResponse>("/uploads", {
    method: "POST",
    body: formData,
  });
}
