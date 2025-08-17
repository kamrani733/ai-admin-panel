import { Grid, List ,RefreshCw} from "lucide-react";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import {
  WalletFilters as WalletFiltersType,
  ViewMode,
} from "@/core/types/wallet/wallet.types";
interface WalletFiltersComponentProps {
  onRefresh: () => void;
  filters: WalletFiltersType;
  onFiltersChange: (filters: WalletFiltersType) => void;
  availableNetworks: string[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  isRefetching: boolean;
}
export default function WalletFiltersComponent({
  onRefresh,
  isRefetching,
  filters,
  onFiltersChange,
  availableNetworks,
  viewMode,
  onViewModeChange,
}: WalletFiltersComponentProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex flex-col lg:flex-row gap-4 items-center lg:items-start justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full lg:w-fit">
          <div className="flex-1 lg:max-w-md">
            <Input
              type="text"
              placeholder="Search wallets..."
              value={filters.search}
              onChange={(e) =>
                onFiltersChange({ ...filters, search: e.target.value })
              }
              variant="search"
              className="w-full"
            />
          </div>
          <div className="min-w-[150px]">
            <select
              value={filters.network}
              onChange={(e) =>
                onFiltersChange({ ...filters, network: e.target.value })
              }
              className="w-full h-10 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Networks</option>
              {availableNetworks.map((network) => (
                <option key={network} value={network}>
                  {network.charAt(0).toUpperCase() + network.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
          <div className="flex items-center gap-2 justify-between w-full lg:w-fit">
            <Button
              onClick={onRefresh}
              variant="outline"
              size="sm"
              disabled={isRefetching}
              className="flex items-center h-10 gap-2"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
           
          <Button
            variant={viewMode === "grid" ? "primary" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("grid")}
            className="p-2"
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === "table" ? "primary" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange("table")}
             className="p-2"
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
          </div>
      </div>
    </div>
  );
}
