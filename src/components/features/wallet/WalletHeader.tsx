import { Plus,RefreshCw, Crown, DollarSign, Timer } from "lucide-react";
import {

  Wallet,

} from "lucide-react";
import Button from "@/components/ui/button";

interface WalletHeaderProps {
  onRefresh: () => void;
  onAddWallet: () => void;
  isRefetching: boolean;
  totalWallets:number
}

export default function WalletHeader({ onRefresh, onAddWallet, isRefetching,totalWallets }: WalletHeaderProps) {
  return (

    <>
    <div className="relative overflow-hidden">
        <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl shadow-green-500/5 dark:shadow-green-400/5">
          <div className="px-8 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 rounded-full blur opacity-75"></div>
                    <div className="relative bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-orange-800 to-red-800 dark:from-white dark:via-orange-200 dark:to-red-200 bg-clip-text text-transparent">
                      Admin Wallet
                    </h1>
                    <p className="text-base text-gray-600 dark:text-gray-300 mt-2">
                     Manage and monitor your cryptocurrency wallets
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-green-900/20 rounded-full">
                    <DollarSign className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
                      {isRefetching ? "Loading..." : `${totalWallets || 0} Wallets`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-emerald-900/20 rounded-full">
                    <Timer className="w-4 h-4 text-red-600 dark:text-red-400" />
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      Subscription Wallets
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5" />}
                  onClick={onAddWallet} 
                  className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-200 px-8 py-3"
                >
                   Create New Wallet
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
{/*  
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
       
      </div> */}
    </div>
      
      
      </>
    
  );
}