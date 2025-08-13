import { useState, useCallback, useEffect } from "react";
import { useCreateWallet, useUpdateWallet } from "./useWallets";
import type {
  CreateWalletRequest,
  WalletData,
} from "@/core/types/wallet/wallet.types";

interface UseWalletFormProps {
  mode: "create" | "edit";
  wallet?: WalletData | null;
  onSuccess?: () => void;
}

export function useWalletForm({ mode, wallet, onSuccess }: UseWalletFormProps) {
  const [formData, setFormData] = useState<CreateWalletRequest>({
    title: "",
    network: "",
    mnemonic: "",
    mainAddress: "",
  });

  const [errors, setErrors] = useState({
    title: "",
    network: "",
    mnemonic: "",
    mainAddress: "",
  });

  const createWalletMutation = useCreateWallet();
  const updateWalletMutation = useUpdateWallet();

  const isLoading =
    createWalletMutation.isPending || updateWalletMutation.isPending;

  useEffect(() => {
    if (mode === "edit" && wallet) {
      setFormData({
        title: wallet.title,
        network: wallet.network,
        mnemonic: wallet.mnemonic,
        mainAddress: wallet.mainAddress,
      });
    } else {
      setFormData({
        title: "",
        network: "",
        mnemonic: "",
        mainAddress: "",
      });
    }
    setErrors({
      title: "",
      network: "",
      mnemonic: "",
      mainAddress: "",
    });
  }, [mode, wallet]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));

      if (errors[name as keyof typeof errors]) {
        setErrors((prev) => ({ ...prev, [name]: "" }));
      }
    },
    [errors]
  );

  const validateForm = useCallback(() => {
    const newErrors = {
      title: "",
      network: "",
      mnemonic: "",
      mainAddress: "",
    };

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!formData.network.trim()) {
      newErrors.network = "Network is required";
    }
    if (!formData.mnemonic.trim()) {
      newErrors.mnemonic = "Mnemonic is required";
    }
    if (!formData.mainAddress.trim()) {
      newErrors.mainAddress = "Main address is required";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!validateForm()) return;

      try {
        if (mode === "create") {
          await createWalletMutation.mutateAsync(formData);
        } else if (mode === "edit" && wallet) {
          await updateWalletMutation.mutateAsync({
            id: wallet.id,
            data: formData,
          });
        }
        onSuccess?.();
      } catch (error) {
        console.error("Form submission error:", error);
      }
    },
    [
      mode,
      wallet,
      formData,
      validateForm,
      createWalletMutation,
      updateWalletMutation,
      onSuccess,
    ]
  );

  const resetForm = useCallback(() => {
    if (mode === "edit" && wallet) {
      setFormData({
        title: wallet.title,
        network: wallet.network,
        mnemonic: wallet.mnemonic,
        mainAddress: wallet.mainAddress,
      });
    } else {
      setFormData({
        title: "",
        network: "",
        mnemonic: "",
        mainAddress: "",
      });
    }
    setErrors({
      title: "",
      network: "",
      mnemonic: "",
      mainAddress: "",
    });
  }, [mode, wallet]);

  return {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleSubmit,
    resetForm,
  };
}
