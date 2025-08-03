"use client";

import { useMutation } from "@tanstack/react-query";
import { Login } from "@/core/services/api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LoginRequest, LoginResponse, UseLoginOptions } from "@/core/types/auth.types";


  // In the previous code, because you wanted to use toast.promise, you had to create a custom mutate function.
  // Instead of that, you can use mutateAsync.
export function useLogin(options?: UseLoginOptions) {
  const router = useRouter();
  const { mutateAsync, isPending } = useMutation<
    LoginResponse,
    Error,
    LoginRequest
  >({
    mutationFn: Login,
  });

  const mutate = async (data: LoginRequest) => {
    await toast.promise(
      (async () => {
        const res = await mutateAsync(data);
        if (!res.success || !res.data?.accessToken) {
          throw new Error(res.message || "Login failed");
        }
        if(options?.onSuccess) {
          options.onSuccess(res);
        } else {
          // redirectTo is optional 
          router.push(options?.redirectTo || "/dashboard");
        }
        return res;
      })(),
      {
        loading: "Logging in...",
        success: "Login successful!",
        error: (err) => {
        const message = (err as Error & { response?: { data?: { message?: string } } })?.response?.data?.message || err.message || "Login failed";
        return message;
      },
      }
    );
  };

  // const { mutate: loginMutation, isPending } = useMutation<
  //   LoginResponse,
  //   Error,
  //   LoginRequest
  // >({
  //   mutationFn: ({ username, password }: LoginRequest) =>
  //     Login({ username, password }),
  //   onSuccess: (data: LoginResponse) => {
  //     if (data.success && data.data.token) {
  //       router.push("/dashboard");
  //     } else {
  //       throw new Error(data.message || "Login failed");
  //     }
  //   },
  //   onError: (err) => {
  //     console.error("Login Error:", err);
  //   },
  // });

  // const mutate = (data: LoginRequest) => {
  //   const loginPromise = new Promise<LoginResponse>((resolve, reject) => {
  //     loginMutation(data, {
  //       onSuccess: (result) => {
  //         resolve(result);
  //       },
  //       onError: (error) => {
  //         console.error("Login mutation error:", error);
  //         reject(error);
  //       },
  //     });
  //   });

  //   toast.promise(loginPromise, {
  //     loading: "Logging in...",
  //     success: () => "Login successful!",
  //     error: (err) => `Login failed: ${err.message || "Unknown error"}`,
  //   });
  // };

  return { mutate, isPending };
}

