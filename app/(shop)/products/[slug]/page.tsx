"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useCart } from "../../../context/cartcontext";

export default function ProductPage() {
  const { addToCart } = useCart();
  const router = useRouter();
  const params = useParams();
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>("M");

  const sizes: string[] = ["S", "M", "L", "XL", "XXL"];

  const rawSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const slug = rawSlug ? decodeURIComponent(rawSlug).toLowerCase() : "";
  const isWhite = slug.includes("white");

  const product = isWhite
    ? {
        id: "tee-02",
        slug: "white-tshirt",
        name: "Classic Heavyweight White Tee",
        price: "E£ 650.00",
        priceValue: 650,
        image: "/white-t.webp",
        alt: "Classic Heavyweight White Tee"
      }
    : {
        id: "tee-01",
        slug: "black-tshirt",
        name: "Classic Heavyweight Black Tee",
        price: "E£ 590.00",
        priceValue: 590,
        image: "/black-t.jpg",
        alt: "Classic Heavyweight Black Tee"
      };

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.priceValue,
        image: product.image,
        size: selectedSize
      },
      quantity
    );
    setQuantity(1);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  return (
    <div className="w-full py-8 max-w-4xl mx-auto animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        
        {/* الجانب الأيمن: صورة المنتج */}
        <div className="w-full aspect-[3/4] bg-neutral-50 overflow-hidden border border-neutral-100">
          <img 
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover grayscale contrast-125"
          />
        </div>

        {/* الجانب الأيسر: تفاصيل المنتج */}
        <div className="flex flex-col text-xs">
          <h1 className="text-sm font-bold tracking-wider uppercase text-neutral-900 mb-2">
            {product.name}
          </h1>
          <p className="text-sm font-medium text-neutral-500 mb-8">
            {product.price}
          </p>

          <hr className="border-neutral-100 mb-6" />

          {/* اختيار المقاس */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold tracking-wider uppercase text-neutral-700">Size: {selectedSize}</span>
            </div>
            <div className="flex gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 border font-bold transition-all duration-300 ${
                    selectedSize === size 
                      ? "border-black bg-black text-white" 
                      : "border-neutral-200 text-neutral-600 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

         {/* الـ Counter وزرار الـ Add to Cart مع تأثيرات الـ Hover والـ Click الجديدة */}
<div className="flex gap-3 mb-3">
  <div className="flex items-center border border-neutral-200 bg-white">
    <button type="button" onClick={decrement} className="px-3 py-3 font-bold text-neutral-500 hover:text-black transition-colors duration-300">-</button>
    <span className="px-3 py-3 font-bold text-center min-w-8">{quantity}</span>
    <button type="button" onClick={increment} className="px-3 py-3 font-bold text-neutral-500 hover:text-black transition-colors duration-300">+</button>
  </div>

  <button 
    type="button" 
    onClick={handleAddToCart}
    className="flex-1 border border-black font-bold tracking-[2px] uppercase bg-white text-black hover:bg-black hover:text-white active:scale-95 transition-all duration-200 ease-in-out"
  >
    Add to cart
  </button>
</div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="w-full bg-black text-white py-4 font-bold tracking-[2px] uppercase text-center hover:bg-neutral-800 transition-colors duration-300"
          >
            Buy it now
          </button>

        </div>
      </div>
    </div>
  );
}