import { AxiosError } from "axios";
import { ApiError } from "../types/auth";

export const handleError = (error: unknown): ApiError => {
  if (error instanceof AxiosError && error.response) {
    const { status, data } = error.response;
    return {
      success: false,
      data: null,
      message: data.message || "An error occurred",
      code: status as ApiError["code"],
    };
  }
  return {
    success: false,
    data: null,
    message: "Unexpected error",
    code: 500,
  };
};