"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { removeAuthToken } from "@/core/utils/cookie.service";

export function useLogout() {
  const router = useRouter();

  const { mutate: logoutMutation, isPending } = useMutation({
    mutationFn: async () => {
      removeAuthToken();
      await new Promise((resolve) => setTimeout(resolve, 100));

      return true;
    },
    onSuccess: () => {
      router.replace("/auth/login");
    },
    onError: (error) => {
      console.error("Logout error:", error);
      router.replace("/auth/login");
    },
  });

  const logout = () => {
    const logoutPromise = new Promise((resolve, reject) => {
      logoutMutation(undefined, {
        onSuccess: () => resolve(true),
        onError: (error) => reject(error),
      });
    });

    toast.promise(logoutPromise, {
      loading: "Logging out...",
      success: "Logged out successfully!",
      error: "Logout completed",
    });
  };

  return { logout, isPending };
}
