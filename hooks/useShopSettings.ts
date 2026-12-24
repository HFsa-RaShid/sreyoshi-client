import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

export interface ShopSettings {
  email?: string;
  phone?: string;
  address?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  linkedinUrl?: string;
  ourStory?: string;
  privacyPolicy?: string;
  termsConditions?: string;
  refundPolicy?: string;
}

/** Contact details, social links and page texts managed from the admin panel. */
export const useShopSettings = () =>
  useQuery<ShopSettings>({
    queryKey: ["shop-settings"],
    queryFn: async () => (await axiosInstance.get("/shop-settings")).data?.data || {},
    staleTime: 1000 * 60 * 10,
  });
