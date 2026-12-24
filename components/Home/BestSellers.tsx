"use client";

import ProductCarousel from "./ProductCarousel";

export default function BestSellers() {
  return (
    <ProductCarousel
      title="Best Sellers"
      promotion="Best Sellers"
      sortBy={(a, b) => (b.salesCount || 0) - (a.salesCount || 0)}
      showRating
    />
  );
}
