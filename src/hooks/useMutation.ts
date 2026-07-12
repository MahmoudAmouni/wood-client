"use client";

import { useCallback, useState } from "react";
import { ApiError } from "@/lib/http/client";
import type { AsyncState } from "./async-state";

export function useMutation<Args extends unknown[], TOutput>(
  fn: (...args: Args) => Promise<TOutput>,
) {
  const [state, setState] = useState<AsyncState<TOutput>>({ status: "idle" });

  const mutate = useCallback(
    async (...args: Args): Promise<TOutput | undefined> => {
      setState({ status: "loading" });
      try {
        const data = await fn(...args);
        setState({ status: "success", data });
        return data;
      } catch (error) {
        const message = error instanceof ApiError ? error.message : "Something went wrong";
        setState({ status: "error", error: message });
        return undefined;
      }
    },
    [fn],
  );

  return { state, mutate };
}
