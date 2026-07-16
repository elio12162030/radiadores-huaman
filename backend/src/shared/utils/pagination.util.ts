export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

const MAX_LIMIT = 50;
const DEFAULT_LIMIT = 12;
const DEFAULT_PAGE = 1;

/**
 * Parses and validates pagination query params.
 */
export function parsePagination(query: { page?: string; limit?: string }): PaginationParams {
  let page = parseInt(query.page || String(DEFAULT_PAGE), 10);
  let limit = parseInt(query.limit || String(DEFAULT_LIMIT), 10);

  if (isNaN(page) || page < 1) page = DEFAULT_PAGE;
  if (isNaN(limit) || limit < 1) limit = DEFAULT_LIMIT;
  if (limit > MAX_LIMIT) limit = MAX_LIMIT;

  return { page, limit };
}

/**
 * Calculates pagination metadata from total count and current params.
 */
export function buildPaginationMeta(total: number, params: PaginationParams): PaginationMeta {
  const totalPages = Math.ceil(total / params.limit);
  return {
    page: params.page,
    limit: params.limit,
    total,
    totalPages,
    hasNext: params.page < totalPages,
    hasPrev: params.page > 1,
  };
}

/**
 * Calculates Prisma skip value from pagination params.
 */
export function paginationToSkip(params: PaginationParams): number {
  return (params.page - 1) * params.limit;
}
