"use client";

import { useState, useMemo } from "react";
import { toast } from "sonner";
import { useWallets } from "@/core/hook/useWallets";
import {
  WalletData,
  WalletFilters,
  ViewMode,
} from "@/core/types/wallet/wallet.types";
import WalletHeader from "@/components/features/wallet/WalletHeader";
import WalletStats from "@/components/features/wallet/WalletStats";
import WalletFiltersComopnents from "@/components/features/wallet/WalletFilters";
import WalletContent from "@/components/features/wallet/WalletContent";
import WalletLoadingState from "@/components/features/wallet/WalletLoadingState";
import WalletErrorState from "@/components/features/wallet/WalletErrorState";
import WalletModal from "@/components/features/wallet/WalletModal";
import DeleteWalletModal from "@/components/features/wallet/DeleteWalletModal";

export default function WalletPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filters, setFilters] = useState<WalletFilters>({
    search: "",
    network: "all",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedWallet, setSelectedWallet] = useState<WalletData | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [walletToDelete, setWalletToDelete] = useState<WalletData | null>(null);

  const { data, isLoading, error, refetch, isRefetching } = useWallets();

  const { filteredWallets, availableNetworks } = useMemo(() => {
    const wallets = data?.data || [];
    const networks = [...new Set(wallets.map((wallet) => wallet.network))];

    const filtered = wallets.filter((wallet) => {
      const matchesSearch =
        wallet.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        wallet.mainAddress.toLowerCase().includes(filters.search.toLowerCase());
      const matchesNetwork =
        filters.network === "all" || wallet.network === filters.network;
      return matchesSearch && matchesNetwork;
    });

    return { filteredWallets: filtered, availableNetworks: networks };
  }, [data?.data, filters]);

  const handleCopy = (text: string, type: "address" | "mnemonic") => {
    console.log(`Copied ${type}:`, text);
  };

  const handleRefresh = () => {
    refetch();
    toast.success("Wallets refreshed successfully!");
  };

  const handleAddWallet = () => {
    setModalMode("create");
    setSelectedWallet(null);
    setIsModalOpen(true);
  };

  const handleEditWallet = (wallet: WalletData) => {
    setModalMode("edit");
    setSelectedWallet(wallet);
    setIsModalOpen(true);
  };

  const handleDeleteWallet = (wallet: WalletData) => {
    setWalletToDelete(wallet);
    setIsDeleteModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedWallet(null);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setWalletToDelete(null);
  };

  if (isLoading) {
    return <WalletLoadingState />;
  }

  if (error) {
    return <WalletErrorState error={error} onRetry={handleRefresh} />;
  }

  return (
    <div className="space-y-6">
      <WalletHeader
        onRefresh={handleRefresh}
        onAddWallet={handleAddWallet}
        isRefetching={isRefetching}
        totalWallets={data?.data?.length || 0}
      />

      <WalletStats
        totalWallets={data?.data?.length || 0}
        networksCount={availableNetworks.length}
        filteredCount={filteredWallets.length}
      />

      <WalletFiltersComopnents
       onRefresh={handleRefresh}
        filters={filters}
        onFiltersChange={setFilters}
        availableNetworks={availableNetworks}
        viewMode={viewMode}
        isRefetching={isRefetching}
        onViewModeChange={setViewMode}
      />

      <WalletContent
        wallets={filteredWallets}
        viewMode={viewMode}
        onCopy={handleCopy}
        onEdit={handleEditWallet}
        onDelete={handleDeleteWallet}
        onAddWallet={handleAddWallet}
      />

      <WalletModal
        isOpen={isModalOpen}
        onClose={closeModal}
        mode={modalMode}
        wallet={selectedWallet}
      />

      <DeleteWalletModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        wallet={walletToDelete}
      />
    </div>
  );
}
