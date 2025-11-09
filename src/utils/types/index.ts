import type { ReactNode } from "react";
import type { ColumnType, SortOrder } from "../../shared/types";

export type { ColumnType, SortOrder };

export interface CellRendererProps {
  value: unknown;
  columnType: ColumnType;
}

export type CellRenderer = (props: CellRendererProps) => ReactNode;
