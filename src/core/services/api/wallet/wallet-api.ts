import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import {
  WalletResponse,
  SingleWalletResponse,
  CreateWalletRequest,
  UpdateWalletRequest,
  DeleteWalletResponse,
} from "@/core/types/wallet/wallet.types";

// Get all wallets
export async function getWallets(): Promise<WalletResponse> {
  const response = await http.get<WalletResponse>(ApiRoutes.wallet);
  return response.data;
}

// Get single wallet by ID
export async function getWalletById(id: string): Promise<SingleWalletResponse> {
  const response = await http.get<SingleWalletResponse>(
    `${ApiRoutes.wallet}/${id}`
  );
  return response.data;
}

// Create new wallet
export async function createWallet(
  data: CreateWalletRequest
): Promise<SingleWalletResponse> {
  const response = await http.post<SingleWalletResponse>(
    ApiRoutes.wallet,
    data
  );
  return response.data;
}

// Update existing wallet
export async function updateWallet(
  id: string,
  data: UpdateWalletRequest
): Promise<SingleWalletResponse> {
  const response = await http.put<SingleWalletResponse>(
    `${ApiRoutes.wallet}/${id}`,
    data
  );
  return response.data;
}

// Delete wallet
export async function deleteWallet(id: string): Promise<DeleteWalletResponse> {
  const response = await http.delete<DeleteWalletResponse>(
    `${ApiRoutes.wallet}/${id}`
  );
  return response.data;
}
