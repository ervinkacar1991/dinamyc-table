import React, { memo } from "react";
import { formatDate } from "../../utils/date";
import { formatCurrency } from "../../utils/currency";
import { getStatusColor } from "../../utils/common";
import type { CellRendererProps } from "../../utils/types";

export const TableCell = memo(
  ({ value, columnType }: CellRendererProps): React.ReactNode => {
    switch (columnType) {
      case "date": {
        if (!value) return "";
        return (
          <span className="text-gray-900">
            {formatDate(value as string | Date)}
          </span>
        );
      }

      case "currency": {
        return (
          <span className="font-medium text-gray-900">
            {formatCurrency(value as number | string)}
          </span>
        );
      }

      case "status": {
        const statusValue = String(value ?? "");
        const colorClass = getStatusColor(statusValue);

        return (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${colorClass}`}
          >
            {statusValue}
          </span>
        );
      }

      case "text":
      default: {
        return <span className="text-gray-900">{String(value ?? "")}</span>;
      }
    }
  },
  (prevProps, nextProps) => {
    return (
      prevProps.value === nextProps.value &&
      prevProps.columnType === nextProps.columnType
    );
  }
);

TableCell.displayName = "TableCell";
