"use client";

import { useCallback, useEffect, useState } from "react";
import * as priceListApi from "@/lib/api/price-list.api";
import { ApiError } from "@/lib/http/client";
import type { CreatePriceListItemInput, PriceListItem, UpdatePriceListItemInput } from "@/lib/types";
import type { AsyncState } from "./async-state";

export function usePriceList() {
  const [state, setState] = useState<AsyncState<PriceListItem[]>>({ status: "idle" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const data = await priceListApi.list();
      setState({ status: "success", data });
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Failed to load price list";
      setState({ status: "error", error: message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create(input: CreatePriceListItemInput) {
    await priceListApi.create(input);
    await load();
  }

  async function update(id: string, input: UpdatePriceListItemInput) {
    await priceListApi.update(id, input);
    await load();
  }

  async function remove(id: string) {
    await priceListApi.remove(id);
    await load();
  }

  return { state, reload: load, create, update, remove };
}
