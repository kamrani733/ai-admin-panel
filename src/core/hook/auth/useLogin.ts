"use client";

import { useMutation } from "@tanstack/react-query";
import { Login } from "@/core/services/api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LoginRequest, LoginResponse, UseLoginOptions } from "@/core/types/auth.types";
import { setAuthToken } from "@/core/utils/cookie.service";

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
    try {
      const res = await mutateAsync(data);
      
      if (!res.success) {
        toast.error(res.message || "Login failed");
        return;
      }
      
      if (!res.data?.accessToken) {
        toast.error("No access token received");
        return;
      }
      
      // Set cookies manually here to ensure they're set before redirect
      setAuthToken(
        res.data.accessToken,
        res.data.refreshToken,
        res.data.superAdmin
      );
      
      // Add a small delay to ensure cookies are properly set
      await new Promise(resolve => setTimeout(resolve, 100));
      
      toast.success("Login successful!");
      
      if(options?.onSuccess) {
        options.onSuccess(res);
      } else {
        router.push(options?.redirectTo || "/dashboard");
      }
      
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login failed");
    }
  };

  return { mutate, isPending };
}

