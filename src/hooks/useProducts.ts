"use client";

import { useCallback, useEffect, useState } from "react";
import * as productsApi from "@/lib/api/products.api";
import { ApiError } from "@/lib/http/client";
import type { CreateProductInput, Product, UpdateProductInput } from "@/lib/types";
import type { AsyncState } from "./async-state";

export function useProducts() {
  const [state, setState] = useState<AsyncState<Product[]>>({ status: "idle" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const data = await productsApi.list();
      setState({ status: "success", data });
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Failed to load products";
      setState({ status: "error", error: message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create(input: CreateProductInput) {
    await productsApi.create(input);
    await load();
  }

  async function update(id: string, input: UpdateProductInput) {
    await productsApi.update(id, input);
    await load();
  }

  async function remove(id: string) {
    await productsApi.remove(id);
    await load();
  }

  return { state, reload: load, create, update, remove };
}
