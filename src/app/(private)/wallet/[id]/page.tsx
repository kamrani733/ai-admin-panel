"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useWallet } from "@/core/hook/wallet/useWallets";
import WalletDetailLoadingState from "@/components/features/wallet/WalletDetailLoadingState";
import WalletErrorState from "@/components/features/wallet/WalletErrorState";
import WalletDetailHeader from "@/components/features/wallet/WalletDetailHeader";
import WalletDetailCard from "@/components/features/wallet/WalletDetailCard";
import WalletModal from "@/components/features/wallet/WalletModal";
import DeleteWalletModal from "@/components/features/wallet/DeleteWalletModal";

export default function WalletDetailPage() {
  const params = useParams();
  const router = useRouter();
  const walletId = params.id as string;
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const { data: walletResponse, isLoading, error, refetch } = useWallet(walletId);
  
  const wallet = walletResponse?.data;

  const handleRetry = () => {
    refetch();
  };

  if (isLoading) {
    return <WalletDetailLoadingState />;
  }

  if (error || !wallet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <WalletErrorState error={error as Error} onRetry={handleRetry} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <WalletDetailHeader 
        wallet={wallet}
        onBack={() => router.back()}
        onEdit={() => setIsEditModalOpen(true)}
        onDelete={() => setIsDeleteModalOpen(true)}
      />

      <WalletDetailCard wallet={wallet} />

      {isEditModalOpen && (
        <WalletModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          wallet={wallet}
          mode="edit"
        />
      )}
      
      {isDeleteModalOpen && (
        <DeleteWalletModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          wallet={wallet}
        />
      )}
    </div>
  );
}
