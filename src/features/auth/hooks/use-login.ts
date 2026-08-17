"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { authApi } from "@/features/auth/api/auth.api";
import { queryKeys } from "@/lib/query/query-keys";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: async (data) => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      if (data.needsPasswordChange) {
        toast.info("Signed in. Please update your password soon.");
      } else {
        toast.success("Signed in successfully");
      }
    },
  });
}
