"use client";

import { useCart, CartItem } from "../context/cartcontext"; // تم تعديل المسار ليكون متوافقاً
import Link from "next/link";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  // حساب إجمالي الحساب مع تحديد نوع البيانات رقم (number) لضمان عدم وجود أخطاء
  const totalPrice = cartItems.reduce((total: number, item: CartItem) => total + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="w-full py-20 text-center text-xs animate-fadeIn">
        <h1 className="font-bold tracking-[3px] uppercase text-neutral-400 mb-6">Your Cart is Empty</h1>
        <Link href="/collections/all" className="bg-black text-white px-6 py-3 font-bold tracking-widest uppercase no-underline hover:bg-neutral-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full py-8 max-w-4xl mx-auto px-4 animate-fadeIn text-xs">
      <h1 className="text-sm font-bold tracking-[3px] uppercase mb-12 text-center text-neutral-400">Your Cart</h1>
      
      <div className="flex flex-col gap-6">
        {cartItems.map((item: CartItem) => (
          <div key={`${item.id}-${item.size}`} className="flex justify-between items-center border-b border-neutral-100 pb-6">
            <div className="flex gap-4 items-center">
              <img src={item.image} alt={item.name} className="w-16 aspect-[3/4] object-cover grayscale" />
              <div>
                <h3 className="font-bold uppercase tracking-wider text-black">{item.name}</h3>
                <p className="text-neutral-500 mt-1">Size: {item.size} | Qty: {item.quantity}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="font-bold block mb-2">E£ {item.price * item.quantity}</span>
              <button 
                type="button"
                onClick={() => removeFromCart(item.id, item.size)}
                className="text-neutral-400 underline hover:text-black transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4 border-t border-neutral-200 pt-6">
        <div className="flex justify-between w-full max-w-xs text-sm font-bold">
          <span className="uppercase tracking-wider">Subtotal</span>
          <span>E£ {totalPrice}.00</span>
        </div>
        <Link href="/checkout" className="bg-black text-white w-full max-w-xs py-4 text-center font-bold tracking-[2px] uppercase no-underline hover:bg-neutral-800 transition-colors">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}