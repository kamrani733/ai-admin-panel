import { Plus, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";

interface WalletHeaderProps {
  onRefresh: () => void;
  onAddWallet: () => void;
  isRefetching: boolean;
}

export default function WalletHeader({ onRefresh, onAddWallet, isRefetching }: WalletHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Wallet</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage and monitor your cryptocurrency wallets
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          onClick={onRefresh}
          variant="outline"
          size="sm"
          disabled={isRefetching}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
        <Button onClick={onAddWallet} variant="primary" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Wallet
        </Button>
      </div>
    </div>
  );
}