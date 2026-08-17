export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  products: "/products",
  productDetail: (slug: string) => `/products/${slug}`,
  brands: "/brands",
  categories: "/categories",
} as const;
