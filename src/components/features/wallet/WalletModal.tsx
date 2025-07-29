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
import { WalletData } from "@/core/types/wallet.types";
import { NETWORK_OPTIONS } from "@/core/constants";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet?: WalletData | null;
  mode: "create" | "edit";
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  wallet,
  mode,
}) => {
  const [formData, setFormData] = useState({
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
  }, [mode, wallet, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
            />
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
              <SelectTrigger>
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
            />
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
            />
          </div>
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={isLoading}>
            {mode === "create" ? "Create Wallet" : "Update Wallet"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WalletModal;
