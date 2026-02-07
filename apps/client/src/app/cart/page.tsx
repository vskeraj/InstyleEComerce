"use client";

import PaymentForm from "@/components/PaymentForm";
import ShippingForm from "@/components/ShippingForm";
import useCartStore from "@/stores/cartStore";
import { ShippingFormInputs } from "@/types";
import { ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { createOrder } from "@/api/orders";
import { toast } from "react-toastify";

const steps = [
  { id: 1, title: "Shopping Cart" },
  { id: 2, title: "Shipping Address" },
  { id: 3, title: "Payment & Place Order" },
];

export default function CartPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { getToken } = useAuth();
  const [shippingForm, setShippingForm] = useState<ShippingFormInputs>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const activeStep = parseInt(searchParams.get("step") || "1", 10);
  const { cart, removeFromCart, clearCart } = useCartStore();

  const totalCents = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const totalDollars = (totalCents / 100).toFixed(2);

  const handleCheckout = async () => {
    if (!shippingForm?.email || cart.length === 0) return;
    setCheckoutError(null);
    setIsSubmitting(true);
    const token = await getToken();
    const payload = {
      email: shippingForm.email,
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      amount: totalCents,
    };
    const { order, error } = await createOrder(payload, token);
    setIsSubmitting(false);
    if (error) {
      setCheckoutError(error);
      if (error.includes("sign in")) {
        toast.error(error);
        router.push("/sign-in?redirect_url=/cart");
      } else {
        toast.error(error);
      }
      return;
    }
    if (order) {
      clearCart();
      toast.success("Order placed successfully.");
      router.push("/");
    }
  };

  if (cart.length === 0 && activeStep === 1) {
    return (
      <div className="flex flex-col gap-6 items-center justify-center mt-12">
        <h1 className="text-2xl font-medium">Your Shopping Cart</h1>
        <p className="text-gray-500">Your cart is empty.</p>
        <Link
          href="/products"
          className="text-sm underline text-gray-600 hover:text-black"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 items-center justify-center mt-12">
      <h1 className="text-2xl font-medium">Your Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {steps.map((step) => (
          <div
            className={`flex items-center gap-2 border-b-2 pb-4 ${
              step.id === activeStep ? "border-gray-800" : "border-gray-200"
            }`}
            key={step.id}
          >
            <div
              className={`w-6 h-6 rounded-full text-white p-4 flex items-center justify-center text-sm ${
                step.id === activeStep ? "bg-gray-800" : "bg-gray-400"
              }`}
            >
              {step.id}
            </div>
            <p
              className={`text-sm font-medium ${
                step.id === activeStep ? "text-gray-800" : "text-gray-400"
              }`}
            >
              {step.title}
            </p>
          </div>
        ))}
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-7/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8">
          {activeStep === 1 &&
            cart.map((item) => (
              <div
                className="flex items-center justify-between"
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              >
                <div className="flex gap-8">
                  <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                    <Image
                      src={item.images?.[item.selectedColor] ?? ""}
                      alt={item.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                      <p className="text-xs text-gray-500">
                        Size: {item.selectedSize}
                      </p>
                      <p className="text-xs text-gray-500">
                        Color: {item.selectedColor}
                      </p>
                    </div>
                    <p className="font-medium">
                      ${(item.price / 100).toFixed(2)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item)}
                  className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 transition-all duration-300 text-red-400 flex items-center justify-center cursor-pointer"
                  aria-label="Remove from cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}

          {activeStep === 2 && (
            <ShippingForm setShippingForm={setShippingForm} />
          )}

          {activeStep === 3 && (
            <>
              {!shippingForm ? (
                <p className="text-sm text-gray-500">
                  Please complete the shipping step first.
                </p>
              ) : (
                <>
                  {checkoutError && (
                    <p className="text-sm text-red-500">{checkoutError}</p>
                  )}
                  <PaymentForm
                    onCheckout={handleCheckout}
                    isSubmitting={isSubmitting}
                  />
                </>
              )}
            </>
          )}
        </div>

        <div className="w-full lg:w-5/12 shadow-lg border border-gray-100 p-8 rounded-lg flex flex-col gap-8 h-max">
          <h2 className="font-semibold">Cart Details</h2>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between text-sm">
              <p className="text-gray-500">Subtotal</p>
              <p className="font-medium">${totalDollars}</p>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between">
              <p className="text-gray-800 font-semibold">Total</p>
              <p className="font-medium">${totalDollars}</p>
            </div>
          </div>
          {activeStep === 1 && (
            <button
              type="button"
              onClick={() => router.push("/cart?step=2", { scroll: false })}
              className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
