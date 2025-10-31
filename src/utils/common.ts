export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case "approved":
      return "text-green-700 bg-green-50";
    case "rejected":
      return "text-red-700 bg-red-50";
    case "review":
      return "text-yellow-700 bg-yellow-50";
    default:
      return "text-gray-700 bg-gray-50";
  }
};
