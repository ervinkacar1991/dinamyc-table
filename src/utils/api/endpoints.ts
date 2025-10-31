import { apiClient } from "./client";
import type { User, Transaction, Product } from "../types";

export interface ListParams {
  page?: number;
  limit?: number;
  sortBy?: string | null;
  sortOrder?: "asc" | "desc";
}

export interface DataResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalItems: number;
  };
}

function buildParams(params?: ListParams) {
  if (!params) return {};
  const { page, limit, sortBy, sortOrder } = params;
  return {
    ...(page ? { page } : {}),
    ...(limit ? { limit } : {}),
    ...(sortBy ? { sortBy } : {}),
    ...(sortOrder ? { sortOrder } : {}),
  };
}

export const fetchColumns = async (path: string): Promise<unknown[]> => {
  const res = await apiClient.get<{ columns: unknown[] }>(path);
  return res.data.columns;
};

export const fetchTableData = async <T>(
  path: string,
  params?: ListParams
): Promise<DataResponse<T>> => {
  const res = await apiClient.get<DataResponse<T>>(path, {
    params: buildParams(params),
  });
  return res.data;
};
export const usersApi = {
  getColumns: () => fetchColumns("/api/users/columns"),
  getData: (params?: ListParams) => fetchTableData<User>("/api/users", params),
};

export const transactionsApi = {
  getColumns: () => fetchColumns("/api/transactions/columns"),
  getData: (params?: ListParams) =>
    fetchTableData<Transaction>("/api/transactions", params),
};

export const productsApi = {
  getColumns: () => fetchColumns("/api/products/columns"),
  getData: (params?: ListParams) =>
    fetchTableData<Product>("/api/products", params),
};
