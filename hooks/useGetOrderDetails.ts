/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axiosInstance from "@/lib/axios";
import { authHeaders, useAccessToken } from "./useAccessToken";

/** The signed-in customer's own orders. */
export const useMyOrders = () => {
  const { status } = useSession();
  const token = useAccessToken();

  const { data: orders, isLoading, isError, error, refetch } = useQuery<any[]>({
    queryKey: ["my-orders", token],
    queryFn: async () => {
      const res = await axiosInstance.get("/orders/my-orders", authHeaders(token));
      return res.data?.data || [];
    },
    enabled: !!token,
    retry: false,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });

  return { orders, refetch, isLoading: status === "loading" || isLoading, isError, error };
};
