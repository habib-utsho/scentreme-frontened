import { axiosClient } from "@/lib/axios/axios-client";
import type { ApiSuccessResponse } from "@/types/api.types";
import type {
  ChangePasswordPayload,
  ForgetPasswordPayload,
  LoginPayload,
  LoginResponseData,
  RegisterCustomerPayload,
  ResetPasswordPayload,
} from "@/types/auth.types";
import type { MeResponse } from "@/types/user.types";

// One function per backend endpoint - see scentreme-server
// src/app/modules/auth/auth.route.ts, user.route.ts and profile.route.ts.
export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponseData> => {
    const { data } = await axiosClient.post<ApiSuccessResponse<LoginResponseData>>(
      "/auth/login",
      payload,
    );
    return data.data;
  },

  // POST /user/create-customer only accepts multipart/form-data with a
  // JSON `data` field (scentreme-server parseMultipartJsonBody middleware).
  registerCustomer: async (payload: RegisterCustomerPayload): Promise<unknown> => {
    const { file, ...rest } = payload;
    const formData = new FormData();
    formData.append("data", JSON.stringify(rest));
    if (file) formData.append("file", file);

    const { data } = await axiosClient.post<ApiSuccessResponse<unknown>>(
      "/user/create-customer",
      formData,
    );
    return data.data;
  },

  refreshToken: async (): Promise<{ accessToken: string }> => {
    const { data } =
      await axiosClient.post<ApiSuccessResponse<{ accessToken: string }>>("/auth/refresh-token");
    return data.data;
  },

  forgetPassword: async (payload: ForgetPasswordPayload): Promise<unknown> => {
    const { data } = await axiosClient.post<ApiSuccessResponse<unknown>>(
      "/auth/forget-password",
      payload,
    );
    return data.data;
  },

  resetPassword: async (payload: ResetPasswordPayload): Promise<unknown> => {
    const { data } = await axiosClient.post<ApiSuccessResponse<unknown>>(
      "/auth/reset-password",
      payload,
    );
    return data.data;
  },

  changePassword: async (payload: ChangePasswordPayload): Promise<unknown> => {
    const { data } = await axiosClient.patch<ApiSuccessResponse<unknown>>(
      "/auth/change-password",
      payload,
    );
    return data.data;
  },

  getMe: async (): Promise<MeResponse> => {
    const { data } = await axiosClient.get<ApiSuccessResponse<MeResponse>>("/profile");
    return data.data;
  },
};
