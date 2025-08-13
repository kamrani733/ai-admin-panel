"use client";

import React, { useState } from "react";
import { Copy, Eye, EyeOff, Calendar, Network, Wallet } from "lucide-react";
import Button from "@/components/ui/button";
import { WalletData } from "@/core/types/wallet/wallet.types";
import { toast } from "sonner";
import { format } from "date-fns";

interface WalletDetailCardProps {
  wallet: WalletData;
}

export default function WalletDetailCard({ wallet }: WalletDetailCardProps) {
  const [showMnemonic, setShowMnemonic] = useState(false);

  const copyToClipboard = async (
    text: string,
    type: "address" | "mnemonic"
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        `${type === "address" ? "Address" : "Mnemonic"} copied successfully!`
      );
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const formatMnemonic = (mnemonic: string) => {
    if (!showMnemonic) {
      return mnemonic
        .split(" ")
        .map(() => "••••")
        .join(" ");
    }
    return mnemonic;
  };

  const getNetworkColor = (network: string) => {
    const colors: Record<string, string> = {
      tron: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
      ethereum:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
      bitcoin:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
      default:
        "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    };
    return colors[network.toLowerCase()] || colors.default;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 space-y-8 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="p-3 bg-primary/10 rounded-xl">
          <Wallet className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {wallet.title}
          </h2>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${getNetworkColor(
              wallet.network
            )}`}
          >
            <Network className="w-4 h-4 mr-2" />
            {wallet.network.charAt(0).toUpperCase() + wallet.network.slice(1)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Wallet ID
        </label>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <p className="text-sm font-mono text-gray-900 dark:text-white break-all">
            {wallet.id}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Main Address
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(wallet.mainAddress, "address")}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            data-testid="copy-address-button"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <p className="text-sm font-mono text-gray-900 dark:text-white break-all">
            {wallet.mainAddress}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Mnemonic Phrase
          </label>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMnemonic(!showMnemonic)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showMnemonic ? (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Hide
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Show
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(wallet.mnemonic, "mnemonic")}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              data-testid="copy-mnemonic-button"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <p className="text-sm font-mono text-gray-900 dark:text-white break-all leading-relaxed">
            {formatMnemonic(wallet.mnemonic)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Created</span>
          </div>
          <p className="text-gray-900 dark:text-white">
            {format(new Date(wallet.createdAt), "MMMM dd, yyyy 'at' HH:mm")}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">Last Updated</span>
          </div>
          <p className="text-gray-900 dark:text-white">
            {format(new Date(wallet.updatedAt), "MMMM dd, yyyy 'at' HH:mm")}
          </p>
        </div>
      </div>
    </div>
  );
}
