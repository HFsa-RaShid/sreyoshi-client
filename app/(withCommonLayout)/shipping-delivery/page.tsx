"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ContentCard } from "@/components/Shared/ContentPage";

interface DeliveryZone {
  _id: string;
  zoneName: string;
  charge: number;
  isActive: boolean;
}

export default function ShippingDeliveryPage() {
  const { data: zones = [] } = useQuery<DeliveryZone[]>({
    queryKey: ["delivery-zones"],
    queryFn: async () => (await axiosInstance.get("/delivery-charge/all-zones")).data?.data || [],
  });
  const activeZones = zones.filter((zone) => zone.isActive);

  return (
    <ContentCard title="Shipping & Delivery">
      {activeZones.length > 0 && (
        <>
          <h3>Delivery charge</h3>
          <ul>
            {activeZones.map((zone) => (
              <li key={zone._id}>
                {zone.zoneName}: ৳{zone.charge}
              </li>
            ))}
          </ul>
        </>
      )}
      <h3>Delivery time</h3>
      <p>Inside Dhaka takes 1-2 business days. Outside Dhaka takes 3-5 business days.</p>
      <h3>Payment</h3>
      <p>Pay in cash on delivery, or online by card or mobile banking when you order.</p>
      <h3>Tracking</h3>
      <p>
        Follow your order from <Link href="/dashboard/my-orders">My Orders</Link>. Need help?{" "}
        <Link href="/contact">Contact us</Link>.
      </p>
    </ContentCard>
  );
}
