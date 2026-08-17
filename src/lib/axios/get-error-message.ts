import { AxiosError } from "axios";

import type { ApiErrorResponse } from "@/types/api.types";

const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";

export function getApiErrorMessage(
  error: unknown,
  fallback: string = DEFAULT_ERROR_MESSAGE,
): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    return data?.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}
