export type ColumnType = "text" | "date" | "currency" | "status";
export type SortOrder = "asc" | "desc";
import type { ReactNode } from "react";

export interface CellRendererProps {
  value: unknown;
  columnType: ColumnType;
}

export type CellRenderer = (props: CellRendererProps) => ReactNode;

export interface Column {
  key: string;
  label: string;
  type: ColumnType;
  align?: "left" | "right" | "center";
}

export interface PaginationInfo {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}
export interface User {
  id: string;
  name: string;
  email: string;
  status: "approved" | "rejected" | "review";
  lastActive: string;
}

export interface Transaction {
  id: string;
  amount: number;
  fee: number;
  merchant: string;
  status: "approved" | "rejected" | "review";
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  supplier: string;
}
