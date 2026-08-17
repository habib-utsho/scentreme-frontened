"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { authApi } from "@/features/auth/api/auth.api";
import { ROUTES } from "@/constants/routes";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.registerCustomer,
    onSuccess: () => {
      toast.success("Account created. Please sign in.");
      router.push(ROUTES.login);
    },
  });
}
