import { useState, useCallback, useEffect } from "react";
import { useCreateAdmin, useUpdateAdmin } from "./useAdmins";
import type {
  CreateAdminRequest,
  UpdateAdminRequest,
  AdminData,
} from "@/core/types/admin.types";

interface UseAdminFormProps {
  mode: "create" | "edit";
  admin?: AdminData | null;
  onSuccess?: () => void;
}

export function useAdminForm({ mode, admin, onSuccess }: UseAdminFormProps) {
  const [formData, setFormData] = useState<CreateAdminRequest>({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });

  const createAdminMutation = useCreateAdmin();
  const updateAdminMutation = useUpdateAdmin();

  const isLoading = createAdminMutation.isPending || updateAdminMutation.isPending;

  useEffect(() => {
    if (mode === "edit" && admin) {
      setFormData({
        username: admin.username,
        password: "",
      });
    } else {
      setFormData({
        username: "",
        password: "",
      });
    }
    setErrors({
      username: "",
      password: "",
    });
  }, [mode, admin?.id]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }, [errors]);

  const validateForm = useCallback(() => {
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
  }, [formData.username, formData.password]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (mode === "create") {
        await createAdminMutation.mutateAsync(formData);
      } else if (mode === "edit" && admin) {
        await updateAdminMutation.mutateAsync({
          id: admin.id,
          data: formData,
        });
      }
      onSuccess?.();
    } catch (error) {
      console.error("Form submission error:", error);
    }
  }, [mode, admin, formData, validateForm, createAdminMutation, updateAdminMutation, onSuccess]);

  const resetForm = useCallback(() => {
    if (mode === "edit" && admin) {
      setFormData({
        username: admin.username,
        password: "",
      });
    } else {
      setFormData({
        username: "",
        password: "",
      });
    }
    setErrors({
      username: "",
      password: "",
    });
  }, [mode, admin?.username]);

  return {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleSubmit,
    resetForm,
  };
}
