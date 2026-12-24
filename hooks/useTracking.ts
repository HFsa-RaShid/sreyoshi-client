import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { authHeaders, useAccessToken } from "./useAccessToken";

export const useGetOrderTracking = (orderId: string) => {
  const token = useAccessToken();

  return useQuery({
    queryKey: ["order-tracking", orderId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/tracking/${orderId}`, authHeaders(token));
      return response.data.data;
    },
    enabled: !!orderId && !!token,
  });
};
