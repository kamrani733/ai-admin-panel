import axios, { AxiosError } from "axios";
import { handleError } from "@/core/utils/handleError";

import { ApiResponse } from "../../../types/auth";
import { Plan } from "@/core/types/plans";

const api = axios.create({
  baseURL: 'http://65.109.170.10:2021/',
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getPlans = async (token: string): Promise<ApiResponse<Plan>> => {
  try {
    const response = await api.get<ApiResponse<Plan>>("/user/plans", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.log("This is plan error", error);
    throw handleError(error);
  }
};
