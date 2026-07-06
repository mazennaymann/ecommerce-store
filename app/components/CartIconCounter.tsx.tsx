"use client";

import Link from "next/link";
import { useCart } from "../context/cartcontext";

export default function CartIconCounter() {
  const { cartCount } = useCart();

  return (
    <div className="font-bold text-xs tracking-wider border-b-2 border-black pb-0.5 hover:text-neutral-500 hover:border-neutral-500 transition-colors duration-300">
      <Link href="/cart">
        CART ({cartCount})
      </Link>
    </div>
  );
}