"use client";

import { useMutation } from "@tanstack/react-query";
import { Login } from "../../api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();

  const { mutate: loginMutation, isPending } = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      Login({ username, password }),
    onSuccess: (data) => {
      console.log("Login Success Data:", data);
      router.push("/dashboard");
    },
    onError: (err) => {
      console.error("Login Error:", err);
    },
  });

  const mutate = (data: { username: string; password: string }) => {
    const loginPromise = new Promise((resolve, reject) => {
      loginMutation(data, {
        onSuccess: (result) => {
          console.log("Login mutation success:", result);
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
