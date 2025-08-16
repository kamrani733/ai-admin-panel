import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateWallet, useUpdateWallet } from "@/core/hook/useWallets";
import { WalletData } from "@/core/types/wallet/wallet.types";
import { NETWORK_OPTIONS } from "@/core/constants";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet?: WalletData | null;
  mode: "create" | "edit";
}

export default function WalletModal({
  isOpen,
  onClose,
  wallet,
  mode,
}: WalletModalProps) {
  const [formData, setFormData] = useState({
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
    // Clear errors when modal opens/closes
    setErrors({
      title: "",
      network: "",
      mnemonic: "",
      mainAddress: "",
    });
  }, [mode, wallet, isOpen]);

  const validateForm = () => {
    const newErrors = {
      title: "",
      network: "",
      mnemonic: "",
      mainAddress: "",
    };

    let isValid = true;

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
      isValid = false;
    }

    if (!formData.network.trim()) {
      newErrors.network = "Network is required";
      isValid = false;
    }

    if (!formData.mnemonic.trim()) {
      newErrors.mnemonic = "Mnemonic is required";
      isValid = false;
    }

    if (!formData.mainAddress.trim()) {
      newErrors.mainAddress = "Main Address is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    if (mode === "create") {
      createWalletMutation.mutate(formData, {
        onSuccess: () => {
          onClose();
          setFormData({
            title: "",
            network: "",
            mnemonic: "",
            mainAddress: "",
          });
          setErrors({
            title: "",
            network: "",
            mnemonic: "",
            mainAddress: "",
          });
        },
      });
    } else if (mode === "edit" && wallet) {
      updateWalletMutation.mutate(
        { id: wallet.id, data: formData },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-full sm:w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Add New Wallet" : "Edit Wallet"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="title" required>
              Title
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter wallet title"
              required
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="network" required>
              Network
            </Label>
            <Select
              value={formData.network}
              onValueChange={(value) => handleInputChange("network", value)}
              required
            >
              <SelectTrigger className={errors.network ? "border-red-500" : ""}>
                <SelectValue placeholder="Select network" />
              </SelectTrigger>
              <SelectContent>
                {NETWORK_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.network && (
              <p className="text-sm text-red-500">{errors.network}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="mainAddress" required>
              Main Address
            </Label>
            <Input
              id="mainAddress"
              value={formData.mainAddress}
              onChange={(e) => handleInputChange("mainAddress", e.target.value)}
              placeholder="Enter main address"
              required
              className={errors.mainAddress ? "border-red-500" : ""}
            />
            {errors.mainAddress && (
              <p className="text-sm text-red-500">{errors.mainAddress}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="mnemonic" required>
              Mnemonic
            </Label>
            <Textarea
              id="mnemonic"
              value={formData.mnemonic}
              onChange={(e) => handleInputChange("mnemonic", e.target.value)}
              placeholder="Enter mnemonic phrase"
              rows={3}
              required
              className={errors.mnemonic ? "border-red-500" : ""}
            />
            {errors.mnemonic && (
              <p className="text-sm text-red-500">{errors.mnemonic}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              type="button"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              {mode === "create" ? "Create Wallet" : "Update Wallet"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
