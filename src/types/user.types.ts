import type { Role } from "@/constants/roles";

// Matches scentreme-server prisma/schema.prisma `Profile` model
export interface Profile {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  date_of_birth: string | null;
  avatar_url: string | null;
  gender: "Male" | "Female" | "Other" | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// Matches the GET /profile response in scentreme-server
// (profile.service.ts#getMe -> Omit<User, "password"> & { profile: Profile })
export interface MeResponse {
  id: string;
  email: string;
  role: Role;
  status: "active" | "inactive" | "deleted";
  needsPasswordChange: boolean;
  last_login_at: string | null;
  failed_login_attempts: number;
  locked_until: string | null;
  createdAt: string;
  updatedAt: string;
  profile: Profile | null;
}
