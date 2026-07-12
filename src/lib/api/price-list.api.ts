import { httpClient } from "@/lib/http/client";
import type { CreatePriceListItemInput, PriceListItem, UpdatePriceListItemInput } from "@/lib/types";

export function list(): Promise<PriceListItem[]> {
  return httpClient<PriceListItem[]>("/price-list", {
    cache: "no-store",
  });
}

export function create(input: CreatePriceListItemInput): Promise<PriceListItem> {
  return httpClient<PriceListItem>("/price-list", {
    method: "POST",
    body: input,
  });
}

export function update(id: string, input: UpdatePriceListItemInput): Promise<PriceListItem> {
  return httpClient<PriceListItem>(`/price-list/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function remove(id: string): Promise<void> {
  return httpClient<void>(`/price-list/${id}`, {
    method: "DELETE",
  });
}
