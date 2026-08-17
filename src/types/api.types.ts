// Matches src/app/utils/sendResponse.ts and src/app/middleware/errHandler.ts in scentreme-server

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPage: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
  meta: PaginationMeta | null;
  accessToken?: string;
  refreshToken?: string;
}

export interface ApiErrorSource {
  path: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errorSources: ApiErrorSource[];
  stack?: string;
}
