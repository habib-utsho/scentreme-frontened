import { axiosClient } from "@/lib/axios/axios-client";
import type { ApiSuccessResponse } from "@/types/api.types";
import type { Brand, BrandListParams } from "@/types/catalog.types";

export const brandApi = {
  getBrands: async (params: BrandListParams = {}): Promise<ApiSuccessResponse<Brand[]>> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<Brand[]>>("/brand", { params });
    return data;
  },
};
