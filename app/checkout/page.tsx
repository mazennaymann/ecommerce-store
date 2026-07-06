"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useCart, CartItem } from "../context/cartcontext"; 
import { supabase } from "../lib/supabase"; // 1. ربط قاعدة البيانات هنا

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart(); 

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "Cairo",
    phone: "",
    email: "",
  });

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  // حساب إجمالي المنتجات الفعلي اللي جاي من السلة
  const subtotal = cartItems.reduce((total: number, item: CartItem) => total + (item.price * item.quantity), 0);
  
  // مصاريف الشحن الثابتة
  const shippingFee = 95;
  
  // الإجمالي النهائي (الحساب + الشحن)
  const totalWithShipping = subtotal + shippingFee;

  // 2. تحديث دالة إرسال الطلب لتسجيله في جدول orders بـ Supabase
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const { error } = await supabase
        .from('orders')
        .insert([
          {
            customer_name: `${formData.firstName} ${formData.lastName}`,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            total_price: totalWithShipping,
            items: cartItems, // تخزين المنتجات والكميات والمقاسات كـ JSON
            status: 'Pending'
          }
        ]);

      if (error) {
        console.error("Supabase Error:", error.message);
        alert("حدث خطأ أثناء حفظ الطلب، يرجى المحاولة مرة أخرى.");
        return;
      }

      // فتح مودال النجاح إذا تمت العملية بدون أخطاء
      setIsSuccessOpen(true);

    } catch (err) {
      console.error("Catch Error:", err);
      alert("عفواً، حدث خطأ في الاتصال بالشبكة.");
    }
  };

  // لو السلة فاضية والعميل دخل على الـ Checkout بالخطأ، نرجعه للسلة
  if (cartItems.length === 0 && !isSuccessOpen) {
    return (
      <div className="w-full py-20 text-center text-xs animate-fadeIn">
        <h1 className="font-bold tracking-[3px] uppercase text-neutral-400 mb-6">No items to checkout</h1>
        <Link href="/collections/all" className="bg-black text-white px-6 py-3 font-bold tracking-widest uppercase no-underline hover:bg-neutral-800 transition-colors">
          Go To Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full py-8 max-w-4xl mx-auto px-4 relative animate-fadeIn">
      <h1 className="text-sm font-bold tracking-[3px] uppercase mb-12 text-center text-neutral-400">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12 text-xs">
        {/* الجانب الأيسر: بيانات الشحن */}
        <div className="flex flex-col gap-5">
          <h2 className="text-xs font-bold tracking-wider uppercase mb-2 border-b border-neutral-100 pb-2">
            Shipping Details
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="font-bold uppercase tracking-wider text-neutral-700">First Name *</label>
              <input type="text" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold uppercase tracking-wider text-neutral-700">Last Name *</label>
              <input type="text" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold uppercase tracking-wider text-neutral-700">Address *</label>
            <input type="text" required placeholder="Apartment, suite, unit, street name..." value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="font-bold uppercase tracking-wider text-neutral-700">City *</label>
              <select value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full border border-neutral-200 p-3 outline-none bg-white focus:border-black transition-colors">
                <option value="Cairo">Cairo</option>
                <option value="Giza">Giza</option>
                <option value="Alexandria">Alexandria</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold uppercase tracking-wider text-neutral-700">Phone *</label>
              <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border border-neutral-200 p-3 outline-none focus:border-black transition-colors" />
            </div>
          </div>
        </div>

        {/* الجانب الأيمن: ملخص الطلب الديناميكي */}
        <div className="flex flex-col gap-6 bg-neutral-50 p-6 border border-neutral-100 h-fit">
          <h2 className="text-xs font-bold tracking-wider uppercase border-b border-neutral-200 pb-2">
            Order Summary
          </h2>

          <div className="flex flex-col gap-4 max-h-48 overflow-y-auto pr-2">
            {cartItems.map((item: CartItem) => (
              <div key={`${item.id}-${item.size}`} className="flex justify-between items-center text-neutral-600">
                <span>{item.name} ({item.size}) <span className="font-bold text-black">× {item.quantity}</span></span>
                <span className="font-medium">E£ {item.price * item.quantity}.00</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-neutral-600 border-t border-neutral-200 pt-3">
            <span>Subtotal</span>
            <span className="font-medium">E£ {subtotal}.00</span>
          </div>

          <div className="flex justify-between items-center text-neutral-600 border-t border-neutral-100 pt-3">
            <span>Shipping (Flat Rate)</span>
            <span className="font-medium">E£ {shippingFee}.00</span>
          </div>

          <div className="flex justify-between items-center text-sm font-bold border-t border-neutral-200 pt-4 text-black">
            <span className="tracking-wider uppercase">Total</span>
            <span>E£ {totalWithShipping}.00</span>
          </div>

          <div className="mt-4 p-4 bg-white border border-neutral-200">
            <span className="font-bold tracking-wider uppercase text-neutral-800 block mb-1">Cash On Delivery (COD)</span>
            <p className="text-neutral-500 leading-relaxed m-0">Pay with cash upon delivery to your doorstep.</p>
          </div>

          <button type="submit" className="w-full bg-black text-white py-4 font-bold tracking-[2px] uppercase text-center hover:bg-neutral-800 transition-colors duration-300 mt-2">
            Place Order
          </button>
        </div>
      </form>

      {/* الـ Success Modal */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white border border-neutral-200 p-8 max-w-sm w-full text-center flex flex-col items-center">
            <div className="w-12 h-12 border border-black rounded-full flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xs font-bold tracking-[3px] uppercase mb-3 text-black">Order Confirmed</h2>
            <p className="text-neutral-500 text-xs leading-relaxed tracking-wide mb-8">
              Thank you, <span className="font-bold text-black">{formData.firstName}</span>. Your order of <span className="font-bold text-black">E£ {totalWithShipping}.00</span> has been placed successfully.
            </p>
            {/* 3. تفريغ السلة عند العودة للمتجر */}
            <Link onClick={() => clearCart()} href="/collections/all" className="w-full bg-black text-white py-3 text-xs font-bold tracking-[2px] uppercase hover:bg-neutral-800 transition-colors duration-300 no-underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}