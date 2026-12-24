"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    isHydrated,
    validateAndSyncCart,
  } = useApp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Refresh prices and stock each time the bag opens.
  useEffect(() => {
    if (isCartOpen && isHydrated) validateAndSyncCart();
    // validateAndSyncCart changes with every cart edit; only opening should trigger it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen, isHydrated]);

  useEffect(() => {
    if (!isCartOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", closeCart); // browser back button
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", closeCart);
      previousFocus?.focus();
    };
  }, [isCartOpen, closeCart]);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const hasCartError = cart.some((item) => item.error || item.quantity === 0);

  return (
    <div
      inert={!isCartOpen}
      className={`fixed inset-0 z-[100] ${isCartOpen ? "" : "pointer-events-none"}`}
    >
      <div
        aria-hidden="true"
        onClick={closeCart}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] text-[#2C3E35] shadow-2xl transition-[translate,visibility] duration-300 ${
          isCartOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-serif text-lg font-bold text-[#1A2E22]">Shopping Bag ({itemCount})</h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="cursor-pointer rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-black"
          >
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={44} className="mb-3 opacity-20" />
            <p className="mb-3 font-serif text-lg font-bold">Your shopping bag is empty</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="text-xs font-bold uppercase tracking-wider text-[#FF3F6C] underline"
            >
              Go To Shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
              {cart.map((item) => (
                <li
                  key={item.cartItemId}
                  className={`flex gap-3 rounded-2xl border p-3 shadow-sm ${
                    item.error ? "border-amber-300 bg-amber-50" : "border-gray-100 bg-white"
                  }`}
                >
                  <Image
                    src={item.image}
                    width={80}
                    height={80}
                    alt={item.name}
                    className={`h-20 w-20 shrink-0 rounded-xl bg-gray-50 object-cover ${
                      item.quantity === 0 ? "opacity-50 grayscale" : ""
                    }`}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-sm font-bold text-[#1A2E22]">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="shrink-0 cursor-pointer p-1 text-gray-400 transition-colors hover:text-rose-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {item.selectedShade && (
                      <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-gray-600">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full border border-gray-300"
                          style={{ backgroundColor: item.selectedShade.shadeColorCode || "#ccc" }}
                        />
                        Shade: {item.selectedShade.shadeName}
                      </p>
                    )}

                    {item.error && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-amber-700">
                        <AlertTriangle size={12} /> {item.error}
                      </p>
                    )}

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#FF3F6C]">৳{item.price.toFixed(2)}</span>
                      <div className="flex items-center rounded-xl bg-gray-100 px-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="cursor-pointer p-2 text-gray-500 transition-colors hover:text-[#FF3F6C]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="cursor-pointer p-2 text-gray-500 transition-colors hover:text-[#1A2E22] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 bg-white p-5">
              <div className="mb-4 flex justify-between text-sm font-bold">
                <span className="font-normal text-gray-500">Subtotal</span>
                <span className="text-[#1A2E22]">৳{subtotal.toFixed(2)}</span>
              </div>
              {hasCartError ? (
                <>
                  <button
                    type="button"
                    disabled
                    className="w-full cursor-not-allowed rounded-xl bg-gray-300 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-500"
                  >
                    Proceed To Checkout
                  </button>
                  <p className="mt-2 text-center text-[11px] font-medium text-rose-500">
                    Please change or remove the marked items to continue.
                  </p>
                </>
              ) : (
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full rounded-xl bg-[#1A2E22] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-black"
                >
                  Proceed To Checkout
                </Link>
              )}
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full cursor-pointer text-xs font-semibold text-gray-500 underline hover:text-black"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
