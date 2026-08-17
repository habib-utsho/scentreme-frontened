// Matches scentreme-server src/app/modules/auth/auth.interface.ts and
// src/app/modules/user/user.validation.ts (createCustomerZodSchema)

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  needsPasswordChange: boolean;
}

export interface RegisterCustomerPayload {
  email: string;
  password: string;
  name: string;
  phone: string;
  date_of_birth: string;
  gender: "Male" | "Female" | "Other";
  file?: File;
}

export interface ForgetPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  newPassword: string;
  passwordChangeAccessToken: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}
