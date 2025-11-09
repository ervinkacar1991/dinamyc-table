import { STATUS } from "../shared/constants";

export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case STATUS.APPROVED:
      return "text-green-700 bg-green-50";
    case STATUS.REJECTED:
      return "text-red-700 bg-red-50";
    case STATUS.REVIEW:
      return "text-yellow-700 bg-yellow-50";
    default:
      return "text-gray-700 bg-gray-50";
  }
};
