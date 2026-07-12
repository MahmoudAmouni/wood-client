"use client";

import { useCallback, useEffect, useState } from "react";
import * as servicesApi from "@/lib/api/services.api";
import { ApiError } from "@/lib/http/client";
import type { CreateServiceInput, Service, UpdateServiceInput } from "@/lib/types";
import type { AsyncState } from "./async-state";

export function useServices() {
  const [state, setState] = useState<AsyncState<Service[]>>({ status: "idle" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const data = await servicesApi.list();
      setState({ status: "success", data });
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Failed to load services";
      setState({ status: "error", error: message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create(input: CreateServiceInput) {
    await servicesApi.create(input);
    await load();
  }

  async function update(id: string, input: UpdateServiceInput) {
    await servicesApi.update(id, input);
    await load();
  }

  async function remove(id: string) {
    await servicesApi.remove(id);
    await load();
  }

  return { state, reload: load, create, update, remove };
}
