import { env } from "./env";

export const siteConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  description: "Discover and shop premium fragrances at Scentreme.",
} as const;
