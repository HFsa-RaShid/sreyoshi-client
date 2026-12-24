import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/lib/api";
import axiosInstance from "@/lib/axios";
import { authHeaders, useAccessToken } from "./useAccessToken";

interface NewReview {
  productId: string;
  rating: number;
  comment: string;
}

export const useReviews = (productId?: string) => {
  const queryClient = useQueryClient();
  const token = useAccessToken();

  const { data: reviews = [], isLoading: isLoadingReviews, refetch } = useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/reviews/product/${productId}`);
      return response.data?.data || [];
    },
    enabled: !!productId,
  });

  const { mutateAsync: createReview, isPending: isCreatingReview } = useMutation({
    mutationFn: async ({ productId: product, rating, comment }: NewReview) => {
      const response = await axiosInstance.post("/reviews", { product, rating, comment }, authHeaders(token));
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      toast.success("Thank you! Your review will appear once it is approved.");
    },
    onError: (error) => toast.error(getErrorMessage(error, "Could not submit your review. Please try again.")),
  });

  return { reviews, isLoadingReviews, refetch, createReview, isCreatingReview };
};
