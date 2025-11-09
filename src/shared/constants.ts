export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50, 100] as const;

export const STATUS = {
  APPROVED: "approved",
  REJECTED: "rejected",
  REVIEW: "review",
} as const;

export type Status = (typeof STATUS)[keyof typeof STATUS];

export const SORT_ORDER = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type SortOrder = (typeof SORT_ORDER)[keyof typeof SORT_ORDER];

export const COLUMN_TYPES = {
  TEXT: "text",
  DATE: "date",
  CURRENCY: "currency",
  STATUS: "status",
} as const;

export type ColumnType = (typeof COLUMN_TYPES)[keyof typeof COLUMN_TYPES];
