"use client";

import { useMutation } from "@tanstack/react-query";
import { Login } from "../../api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LoginRequest, LoginResponse } from "@/core/types/auth.types";

export function useLogin() {
  const router = useRouter();

  const { mutate: loginMutation, isPending } = useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: ({ username, password }: LoginRequest) =>
      Login({ username, password }),
    onSuccess: (data: LoginResponse) => {
      // Check if login was successful
      if (data.success && data.data.token) {
        // Redirect to dashboard on successful login
        router.push("/dashboard");
      } else {
        throw new Error(data.message || "Login failed");
      }
    },
    onError: (err) => {
      console.error("Login Error:", err);
    },
  });

  const mutate = (data: LoginRequest) => {
    const loginPromise = new Promise<LoginResponse>((resolve, reject) => {
      loginMutation(data, {
        onSuccess: (result) => {
          resolve(result);
        },
        onError: (error) => {
          console.error("Login mutation error:", error);
          reject(error);
        },
      });
    });

    toast.promise(loginPromise, {
      loading: "Logging in...",
      success: () => "Login successful!",
      error: (err) => `Login failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
