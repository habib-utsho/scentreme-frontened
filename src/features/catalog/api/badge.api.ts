import { axiosClient } from "@/lib/axios/axios-client";
import type { ApiSuccessResponse } from "@/types/api.types";
import type { Badge, BadgeListParams } from "@/types/catalog.types";

export const badgeApi = {
  getBadges: async (params: BadgeListParams = {}): Promise<ApiSuccessResponse<Badge[]>> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<Badge[]>>("/badge", { params });
    return data;
  },
};
