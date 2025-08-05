"use client";

import { useMutation } from "@tanstack/react-query";
import { Logout } from "@/core/services/api/auth/logout-api";
import { useRouter } from "next/navigation";

import { toast } from "sonner";

export function useLogout() {
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation<boolean, Error>({
    mutationFn: Logout,
  });

  const logout = async () => {
    await toast.promise(
      (async () => {
        await mutateAsync();
        router.replace("auth/login");
      })(),
      {
        loading: "Logging out...",
        success: "Logged out successfully!",
        error: (err: Error) =>
          (err as Error & { response?: { data?: { message?: string } } })?.response?.data?.message || err.message || "Logout failed",
      }
    );
  };

  return { logout, isPending };
}






// "use client";

// import { useMutation } from "@tanstack/react-query";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { removeAuthToken } from "@/core/utils/cookie.service";

// export function useLogout() {
//   const router = useRouter();

//   const { mutate: logoutMutation, isPending } = useMutation({
//     mutationFn: async () => {
//       removeAuthToken();
//       await new Promise((resolve) => setTimeout(resolve, 100));

//       return true;
//     },
//     onSuccess: () => {
//       router.replace("/auth/login");
//     },
//     onError: (error) => {
//       console.error("Logout error:", error);
//       router.replace("/auth/login");
//     },
//   });

//   const logout = () => {
//     const logoutPromise = new Promise((resolve, reject) => {
//       logoutMutation(undefined, {
//         onSuccess: () => resolve(true),
//         onError: (error) => reject(error),
//       });
//     });

//     toast.promise(logoutPromise, {
//       loading: "Logging out...",
//       success: "Logged out successfully!",
//       error: "Logout completed",
//     });
//   };

//   return { logout, isPending };
// }
