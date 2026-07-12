import { httpClient } from "@/lib/http/client";
import type { CreateServiceInput, Service, UpdateServiceInput } from "@/lib/types";

export function list(): Promise<Service[]> {
  return httpClient<Service[]>("/services", {
    next: { revalidate: 60 },
  });
}

export function create(input: CreateServiceInput): Promise<Service> {
  return httpClient<Service>("/services", {
    method: "POST",
    body: input,
  });
}

export function update(id: string, input: UpdateServiceInput): Promise<Service> {
  return httpClient<Service>(`/services/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function remove(id: string): Promise<void> {
  return httpClient<void>(`/services/${id}`, {
    method: "DELETE",
  });
}
