import { Plus } from "lucide-react";
import Button from "@/components/ui/button";
import WalletCard from "./WalletCard";
import WalletTable from "./WalletTable";
import { WalletData, ViewMode } from "@/core/types/wallet/wallet.types";

interface WalletContentProps {
  wallets: WalletData[];
  viewMode: ViewMode;
  onCopy: (text: string, type: "address" | "mnemonic") => void;
  onEdit: (wallet: WalletData) => void;
  onDelete: (wallet: WalletData) => void;
  onAddWallet: () => void;
}

export default function WalletContent({
  wallets,
  viewMode,
  onCopy,
  onEdit,
  onDelete,
  onAddWallet,
}: WalletContentProps) {
  if (wallets.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Wallets Found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Get started by creating your first wallet to manage your
            cryptocurrency assets.
          </p>
          <Button onClick={onAddWallet} variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Wallet
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {wallets.map((wallet) => (
            <WalletCard
              key={wallet.id}
              wallet={wallet}
              onCopy={onCopy}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="p-6">
          <WalletTable
            wallets={wallets}
            onCopy={onCopy}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      )}
    </div>
  );
}
