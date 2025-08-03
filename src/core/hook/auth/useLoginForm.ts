import { useState } from "react";
import { useLogin } from "./useLogin";
import type { LoginRequest } from "@/core/types/auth.types";
// import { useRouter } from "next/navigation";

//react-hook-form و zod ======>روش کوتاه تر و کم کد تر استفاده از این دو است

export function useLoginForm() {
//   const router = useRouter();
  const [formData, setFormData] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  const { mutate: login, isPending: isLoading } = useLogin({
    redirectTo: "/dashboard",
    onError: (err) => {
      setErrors((prev) => ({
        ...prev,
        username: err.message || "Login failed",
        password: err.message || "Login failed",
      }));
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = { username: "", password: "" };

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    setErrors(newErrors);
    return !newErrors.username && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    login(formData);
  };

  return {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleSubmit,
  };
}
