"use client";

import React, { useState } from "react";
import {
  Copy,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  Network,
  Wallet,
  ExternalLink, // اضافه کردن آیکون جدید
} from "lucide-react";
import Button from "@/components/ui/button";
import { WalletCardProps } from "@/core/types/wallet.types";
import { toast } from "sonner";
import { format } from "date-fns";
import { useRouter } from "next/navigation"; // اضافه کردن router

export default function WalletCard({
  wallet,
  onCopy,
  onEdit,
  onDelete,
}: WalletCardProps) {
  const [showMnemonic, setShowMnemonic] = useState(false);
  const router = useRouter(); // اضافه کردن router

  const copyToClipboard = async (
    text: string,
    type: "address" | "mnemonic"
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        `${type === "address" ? "Address" : "Mnemonic"} copied successfully!`
      );
      onCopy?.(text, type);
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

  // تابع جدید برای رفتن به صفحه جزئیات
  const handleViewDetails = () => {
    router.push(`/wallet/${wallet.id}`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 space-y-6 border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {wallet.title}
            </h3>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getNetworkColor(
                wallet.network
              )}`}
            >
              <Network className="w-3 h-3 mr-1" />
              {wallet.network.charAt(0).toUpperCase() + wallet.network.slice(1)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* دکمه جدید برای مشاهده جزئیات */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleViewDetails}
            className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:text-green-300 dark:hover:bg-green-900/20"
            title="View Details"
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(wallet)}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-blue-900/20"
            title="Edit Wallet"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(wallet)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
            title="Delete Wallet"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Address */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Main Address
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(wallet.mainAddress, "address")}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <p className="text-sm font-mono text-gray-900 dark:text-white break-all">
            {wallet.mainAddress}
          </p>
        </div>
      </div>

      {/* Mnemonic */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Mnemonic
          </label>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMnemonic(!showMnemonic)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showMnemonic ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(wallet.mnemonic, "mnemonic")}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <p className="text-sm font-mono text-gray-900 dark:text-white break-all">
            {formatMnemonic(wallet.mnemonic)}
          </p>
        </div>
      </div>

      {/* Created Date */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
        <Calendar className="w-4 h-4" />
        <span>
          Created {format(new Date(wallet.createdAt), "MMM dd, yyyy")}
        </span>
      </div>
    </div>
  );
}
