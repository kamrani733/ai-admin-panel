"use client";

import React from "react";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import Button from "@/components/ui/button";
import { WalletData } from "@/core/types/wallet/wallet.types";

interface WalletDetailHeaderProps {
  wallet: WalletData;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function WalletDetailHeader({
  wallet,
  onBack,
  onEdit,
  onDelete,
}: WalletDetailHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {wallet.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Wallet Details
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={onEdit}
          className="text-blue-600 border-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:border-blue-400 dark:hover:bg-blue-900/20"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </Button>
        <Button
          variant="outline"
          onClick={onDelete}
          className="text-red-600 border-red-600 hover:bg-red-50 dark:text-red-400 dark:border-red-400 dark:hover:bg-red-900/20"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </Button>
      </div>
    </div>
  );
}
