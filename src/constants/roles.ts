// Mirrors the Prisma `Role` enum in scentreme-server/prisma/schema.prisma
export const ROLES = {
  ADMIN: "admin",
  MODERATOR: "moderator",
  CUSTOMER: "customer",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
