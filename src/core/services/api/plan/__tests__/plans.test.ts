import {
  getPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan,
} from "../plans";
import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";
import { Plan, CreatePlanData } from "@/core/types/plan.type";

// Mock the http interceptor
jest.mock("@/core/services/interceptor/index.interceptor");
const mockedHttp = http as jest.Mocked<typeof http>;

describe("Plans API Services", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getPlans", () => {
    it("should fetch plans with default parameters", async () => {
      const mockResponse = {
        data: {
          success: true,
          data: [
            {
              id: "1",
              title: "Basic Plan",
              description: "Basic subscription plan",
              features: ["Feature 1", "Feature 2"],
              duration: 30,
              price: 9.99,
              chatLimit: 100,
              vat: 10,
              createdAt: "2024-01-01T00:00:00Z",
              updatedAt: "2024-01-01T00:00:00Z",
            },
          ],
          total: 1,
        },
      };

      mockedHttp.get.mockResolvedValue(mockResponse);

      const result = await getPlans();

      expect(mockedHttp.get).toHaveBeenCalledWith(ApiRoutes.plan, {
        params: {
          pageNumber: undefined,
          pageSize: undefined,
        },
      });
      expect(result).toEqual(mockResponse.data);
    });

    it("should fetch plans with custom pagination", async () => {
      const mockResponse = {
        data: {
          success: true,
          data: [],
          total: 0,
        },
      };

      mockedHttp.get.mockResolvedValue(mockResponse);

      await getPlans({ page: 2, perPage: 10 });

      expect(mockedHttp.get).toHaveBeenCalledWith(ApiRoutes.plan, {
        params: {
          pageNumber: 2,
          pageSize: 10,
        },
      });
    });

    it("should handle API errors", async () => {
      const mockError = new Error("Network error");
      mockedHttp.get.mockRejectedValue(mockError);

      await expect(getPlans()).rejects.toThrow("Network error");
    });
  });

  describe("getPlanById", () => {
    it("should fetch a plan by ID", async () => {
      const planId = "test-plan-id";
      const mockResponse = {
        data: {
          success: true,
          data: {
            id: planId,
            title: "Test Plan",
            description: "Test description",
            features: ["Feature 1"],
            duration: 30,
            price: 19.99,
            chatLimit: 200,
            vat: 15,
            createdAt: "2024-01-01T00:00:00Z",
            updatedAt: "2024-01-01T00:00:00Z",
          },
        },
      };

      mockedHttp.get.mockResolvedValue(mockResponse);

      const result = await getPlanById(planId);

      expect(mockedHttp.get).toHaveBeenCalledWith(
        `${ApiRoutes.plan}/${planId}`
      );
      expect(result).toEqual(mockResponse.data);
    });

    it("should handle plan not found", async () => {
      const planId = "non-existent-id";
      const mockError = new Error("Plan not found");
      mockedHttp.get.mockRejectedValue(mockError);

      await expect(getPlanById(planId)).rejects.toThrow("Plan not found");
    });
  });

  describe("createPlan", () => {
    it("should create a new plan successfully", async () => {
      const createData: CreatePlanData = {
        title: "New Plan",
        description: "New plan description",
        features: ["New Feature 1", "New Feature 2"],
        duration: 60,
        price: 29.99,
        chatLimit: 500,
        vat: 20,
      };

      const mockResponse = {
        data: {
          success: true,
          data: {
            id: "new-plan-id",
            ...createData,
            createdAt: "2024-01-01T00:00:00Z",
            updatedAt: "2024-01-01T00:00:00Z",
          },
        },
      };

      mockedHttp.post.mockResolvedValue(mockResponse);

      const result = await createPlan(createData);

      expect(mockedHttp.post).toHaveBeenCalledWith(ApiRoutes.plan, createData);
      expect(result).toEqual(mockResponse.data.data);
    });

    it("should handle creation failure", async () => {
      const createData: CreatePlanData = {
        title: "Invalid Plan",
        description: "",
        features: [],
        duration: 0,
        price: -1,
        chatLimit: 0,
        vat: 0,
      };

      const mockResponse = {
        data: {
          success: false,
          message: "Validation failed",
        },
      };

      mockedHttp.post.mockResolvedValue(mockResponse);

      await expect(createPlan(createData)).rejects.toThrow("Validation failed");
    });

    it("should handle missing data in response", async () => {
      const createData: CreatePlanData = {
        title: "Test Plan",
        description: "Test",
        features: ["Feature"],
        duration: 30,
        price: 10,
        chatLimit: 100,
        vat: 10,
      };

      const mockResponse = {
        data: {
          success: true,
          data: null,
        },
      };

      mockedHttp.post.mockResolvedValue(mockResponse);

      await expect(createPlan(createData)).rejects.toThrow(
        "Failed to create plan"
      );
    });
  });

  describe("updatePlan", () => {
    it("should update a plan successfully", async () => {
      const planId = "test-plan-id";
      const updateData: Partial<Plan> = {
        title: "Updated Plan Title",
        price: 39.99,
      };

      const mockResponse = {
        data: {
          success: true,
          data: {
            id: planId,
            title: "Updated Plan Title",
            description: "Original description",
            features: ["Feature 1"],
            duration: 30,
            price: 39.99,
            chatLimit: 200,
            vat: 15,
            createdAt: "2024-01-01T00:00:00Z",
            updatedAt: "2024-01-02T00:00:00Z",
          },
        },
      };

      mockedHttp.put.mockResolvedValue(mockResponse);

      const result = await updatePlan(planId, updateData);

      expect(mockedHttp.put).toHaveBeenCalledWith(
        `${ApiRoutes.plan}/${planId}`,
        updateData
      );
      expect(result).toEqual(mockResponse.data);
    });

    it("should handle update errors", async () => {
      const planId = "non-existent-id";
      const updateData = { title: "New Title" };
      const mockError = new Error("Plan not found");

      mockedHttp.put.mockRejectedValue(mockError);

      await expect(updatePlan(planId, updateData)).rejects.toThrow(
        "Plan not found"
      );
    });
  });

  describe("deletePlan", () => {
    it("should delete a plan successfully", async () => {
      const planId = "test-plan-id";
      const mockResponse = {
        data: {
          success: true,
          message: "Plan deleted successfully",
        },
      };

      mockedHttp.delete.mockResolvedValue(mockResponse);

      const result = await deletePlan(planId);

      expect(mockedHttp.delete).toHaveBeenCalledWith(
        `${ApiRoutes.plan}/${planId}`
      );
      expect(result).toEqual(mockResponse.data);
    });

    it("should handle deletion errors", async () => {
      const planId = "non-existent-id";
      const mockError = new Error("Plan not found");

      mockedHttp.delete.mockRejectedValue(mockError);

      await expect(deletePlan(planId)).rejects.toThrow("Plan not found");
    });
  });
});
