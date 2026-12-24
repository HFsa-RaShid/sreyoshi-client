"use client";

import { Product } from "@/Types/types";
import ProductCarousel from "./ProductCarousel";

const createdTime = (product: Product) => (product.createdAt ? new Date(product.createdAt).getTime() : 0);

export default function NewArrivals() {
  return (
    <ProductCarousel
      title="New Arrivals"
      promotion="New Arrivals"
      sortBy={(a, b) => createdTime(b) - createdTime(a)}
      className="border-t border-gray-100/50"
    />
  );
}
