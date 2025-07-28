"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/core/utils/cookie.service";

export function useAuthGuard() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      if (!isAuthenticated()) {
        router.replace("/auth/login");
        return false;
      }
      return true;
    };

    checkAuth();
  }, [router]);

  return {
    isAuthenticated: isAuthenticated(),
  };
}