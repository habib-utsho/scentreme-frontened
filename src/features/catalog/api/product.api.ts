import { axiosClient } from "@/lib/axios/axios-client";
import type { ApiSuccessResponse } from "@/types/api.types";
import type { Product, ProductListParams } from "@/types/catalog.types";

export const productApi = {
  getProducts: async (params: ProductListParams = {}): Promise<ApiSuccessResponse<Product[]>> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<Product[]>>("/product", { params });
    return data;
  },

  getProductBySlug: async (slug: string): Promise<Product> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<Product>>(`/product/slug/${slug}`);
    return data.data;
  },
};
