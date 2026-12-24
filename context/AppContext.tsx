 
"use client";

import toast from "react-hot-toast";
import { Product, ProductShade } from "@/Types/types";
import { API_URL } from "@/lib/api";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export interface CartItem {
  cartItemId: string;
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  quantity: number;
  category: string;
  selectedShade: ProductShade | null;
  // 💡 নিচে নতুন প্রোপার্টিগুলো যোগ করা হয়েছে
  maxStock: number;
  error?: string;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (
    product: Product & { selectedShade?: ProductShade | null },
    qty?: number,
    options?: { openCart?: boolean }, // the bag opens after adding unless this is false
  ) => boolean; // false when the item could not be added
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  toggleWishlist: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isHydrated: boolean; // false until the saved cart has been read from localStorage
  validateAndSyncCart: () => Promise<void>; // 💡 কার্ট ভ্যালিডেশনের গ্লোবাল মেথড
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  // লোকাল স্টোরেজ থেকে ডাটা লোড করা
  useEffect(() => {
    const savedCart = localStorage.getItem("sreyoshi_cart");
    const savedWishlist = localStorage.getItem("sreyoshi_wishlist");

    if (savedCart) {
      try {
        // localStorage does not exist while the page is rendered on the server.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
    setIsHydrated(true);
  }, []);

  // কার্ট ও উইশলিস্ট সেভ করা
  useEffect(() => {
    if (isHydrated) localStorage.setItem("sreyoshi_cart", JSON.stringify(cart));
  }, [cart, isHydrated]);

  useEffect(() => {
    if (isHydrated)
      localStorage.setItem("sreyoshi_wishlist", JSON.stringify(wishlist));
  }, [wishlist, isHydrated]);

  // 💡 ব্যাকএন্ড থেকে কার্টের ফ্রেশ স্টক ভ্যালিডেশন ও সিঙ্ক করার মেথড
  const validateAndSyncCart = useCallback(async () => {
    if (cart.length === 0) return;
    try {
      // আপনার ব্যাকএন্ডের সঠিক এপিআই এন্ডপয়েন্ট এখানে বসাবেন
      const response = await fetch(
        `${API_URL}/products/validate-cart`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: cart.map((item) => ({
              id: item.id,
              shadeName: item.selectedShade?.shadeName,
            })),
          }),
        },
      );

      const result = await response.json();
      if (!result.success) return;

      // ব্যাকএন্ড থেকে ডাটা আসবে: { [cartItemId]: freshStock } ফরম্যাটে
      const freshStocks = result.data;
      const freshPrices = result.prices || {};

      setCart((prev) =>
        prev.map((item) => {
          const freshStock = freshStocks[item.cartItemId] ?? item.maxStock;
          let errorMsg = undefined;
          let finalQty = Math.max(item.quantity, 1); // 0 means it was out of stock last time

          if (freshStock === 0) {
            errorMsg = "Out of Stock";
            finalQty = 0;
          } else if (finalQty > freshStock) {
            errorMsg = `Adjusted to max available (${freshStock})`;
            finalQty = freshStock;
          }

          return {
            ...item,
            price: freshPrices[item.cartItemId] ?? item.price,
            maxStock: freshStock,
            quantity: finalQty,
            error: errorMsg,
          };
        }),
      );
    } catch (error) {
      console.error("Cart stock validation failed", error);
    }
  }, [cart]);

  // ৪. কার্ট-এ অ্যাড করার লজিক (স্টক ভ্যালিডেশনসহ)
  const addToCart = (
    product: Product & { selectedShade?: ProductShade | null },
    qty = 1,
    { openCart: opensCart = true }: { openCart?: boolean } = {},
  ) => {
    const productId = product._id || product.productCode || "";
    const shades = product.shades || [];
    // Cards add without asking for a shade, so fall back to the first one that can be bought.
    const selectedShade =
      product.selectedShade ||
      shades.find((shade) => shade.status !== "Inactive" && shade.stock > 0) ||
      null;
    const maxStock = shades.length > 0 ? (selectedShade?.stock ?? 0) : product.totalStock || 0;

    if (maxStock <= 0) {
      toast.error("Sorry, this item is currently out of stock!");
      return false;
    }

    const cartItemId = `${productId}-${selectedShade?.shadeName || "NoShade"}`;
    const inCart = cart.find((item) => item.cartItemId === cartItemId)?.quantity || 0;
    if (inCart + qty > maxStock) {
      toast.error(
        `Sorry, only ${maxStock} units available.${inCart ? ` You already have ${inCart} in your bag.` : ""}`,
      );
      return false;
    }

    const category =
      typeof product.category === "object"
        ? product.category?.name || ""
        : product.subCategory || product.category || "";

    setCart((prev) => {
      if (prev.some((item) => item.cartItemId === cartItemId)) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, price: product.price, maxStock, quantity: item.quantity + qty, error: undefined }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          id: productId,
          name: product.name,
          price: product.price,
          oldPrice: product.oldPrice,
          image: selectedShade?.shadeImage || product.commonImages?.[0] || "/placeholder.svg",
          quantity: qty,
          category,
          selectedShade,
          maxStock,
        },
      ];
    });
    if (opensCart) openCart();
    return true;
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  // 💡 কোয়ান্টিটি আপডেট করার সময় ম্যাক্স স্টক চেক করা
  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(cartItemId);

    const maxStock = cart.find((item) => item.cartItemId === cartItemId)?.maxStock ?? 0;
    if (quantity > maxStock) {
      toast.error(`Maximum limit reached! Only ${maxStock} items available.`);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity, error: undefined } : item)),
    );
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem("sreyoshi_cart");
  }, []);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        clearCart,
        isCartOpen,
        openCart,
        closeCart,
        isHydrated,
        validateAndSyncCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
