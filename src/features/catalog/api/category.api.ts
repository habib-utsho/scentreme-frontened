import { axiosClient } from "@/lib/axios/axios-client";
import type { ApiSuccessResponse } from "@/types/api.types";
import type { Category, CategoryListParams } from "@/types/catalog.types";

export const categoryApi = {
  getCategories: async (
    params: CategoryListParams = {},
  ): Promise<ApiSuccessResponse<Category[]>> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<Category[]>>("/category", {
      params,
    });
    return data;
  },
};
