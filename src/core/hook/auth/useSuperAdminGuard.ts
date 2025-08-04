"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSuperAdmin } from "@/core/utils/cookie.service";

export function useSuperAdminGuard() {
  const router = useRouter();

  useEffect(() => {
    const checkSuperAdmin = () => {
      if (!getSuperAdmin()) {
        router.replace("/dashboard");
        return false;
      }
      return true;
    };

    checkSuperAdmin();
  }, [router]);

  return getSuperAdmin();
}