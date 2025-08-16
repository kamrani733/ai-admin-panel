"use client";

import React, { useState } from "react";
import { Copy, Edit, Trash2, Eye, EyeOff, ExternalLink } from "lucide-react";
import Button from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WalletTableProps } from "@/core/types/wallet/wallet.types";
import { format } from "date-fns";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function WalletTable({
  wallets,
  onCopy,
  onEdit,
  onDelete,
}: WalletTableProps) {
  const [showMnemonics, setShowMnemonics] = useState<Record<string, boolean>>(
    {}
  );
  const router = useRouter();

  const formatMnemonic = (mnemonic: string, walletId: string) => {
    if (!showMnemonics[walletId]) {
      return mnemonic.split(" ").slice(0, 3).join(" ") + " ••••••••••••";
    }
    return mnemonic;
  };

  const toggleMnemonic = (walletId: string) => {
    setShowMnemonics((prev) => ({
      ...prev,
      [walletId]: !prev[walletId],
    }));
  };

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

  const handleViewDetails = (walletId: string) => {
    router.push(`/admin/wallet/${walletId}`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Network</TableHead>
            <TableHead>Main Address</TableHead>
            <TableHead>Mnemonic</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {wallets.map((wallet) => (
            <TableRow key={wallet.id}>
              <TableCell className="font-medium">
                <div className="flex flex-col">
                  <span className="text-gray-900 dark:text-white">
                    {wallet.title}
                  </span>
                </div>
              </TableCell>

              <TableCell>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getNetworkColor(
                    wallet.network
                  )}`}
                >
                  {wallet.network.charAt(0).toUpperCase() +
                    wallet.network.slice(1)}
                </span>
              </TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-gray-900 dark:text-white truncate max-w-[200px]">
                    {wallet.mainAddress}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(wallet.mainAddress, "address")
                    }
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-gray-900 dark:text-white truncate max-w-[150px]">
                    {formatMnemonic(wallet.mnemonic, wallet.id)}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleMnemonic(wallet.id)}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1"
                    >
                      {showMnemonics[wallet.id] ? (
                        <EyeOff className="w-3 h-3" />
                      ) : (
                        <Eye className="w-3 h-3" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        copyToClipboard(wallet.mnemonic, "mnemonic")
                      }
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {format(new Date(wallet.createdAt), "MMM dd, yyyy")}
                </span>
              </TableCell>

              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewDetails(wallet.id)}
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
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete?.(wallet)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
