"use client";

import { useMutation } from "@tanstack/react-query";
import { Login, googleLogin, appleLogin } from "../../api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();

  const { mutate: loginMutation, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Login({ email, password }),
    onSuccess: () => {
      router.push("/");
    },
    onError: (err) => {
      console.error("Login error:", err);
    },
  });

  const { mutate: googleLoginMutation } = useMutation({
    mutationFn: (token: string) => googleLogin({ token }),
    onSuccess: () => {
      router.push("/");
    },
    onError: (err) => {
      console.error("Google login error:", err);
    },
  });

  const { mutate: appleLoginMutation } = useMutation({
    mutationFn: (token: string) => appleLogin({ token }),
    onSuccess: () => {
      router.push("/");
    },
    onError: (err) => {
      console.error("Apple login error:", err);
    },
  });

  const handleLogin = (data: { email: string; password: string }) => {
    const loginPromise = new Promise((resolve, reject) => {
      loginMutation(data, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(loginPromise, {
      loading: "Logging in...",
      success: () => "Login successful!",
      error: (err) => `Login failed: ${err.message || "Unknown error"}`,
    });
  };

  const handleGoogleLogin = (token: string) => {
    const googlePromise = new Promise((resolve, reject) => {
      googleLoginMutation(token, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(googlePromise, {
      loading: "Logging in with Google...",
      success: "Google login successful!",
      error: (err) => `Google login failed: ${err.message || "Unknown error"}`,
    });
  };

  const handleAppleLogin = (token: string) => {
    const applePromise = new Promise((resolve, reject) => {
      appleLoginMutation(token, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(applePromise, {
      loading: "Logging in with Apple...",
      success: "Apple login successful!",
      error: (err) => `Apple login failed: ${err.message || "Unknown error"}`,
    });
  };

  return {
    login: handleLogin,
    googleLogin: handleGoogleLogin,
    appleLogin: handleAppleLogin,
    isPending,
  };
}
