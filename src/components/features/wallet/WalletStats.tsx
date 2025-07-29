import { Grid, List, Filter } from "lucide-react";

interface WalletStatsProps {
  totalWallets: number;
  networksCount: number;
  filteredCount: number;
}

export default function WalletStats({
  totalWallets,
  networksCount,
  filteredCount,
}: WalletStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <Grid className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total Wallets
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalWallets}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
            <List className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Networks
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {networksCount}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
            <Filter className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Filtered Results
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {filteredCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
