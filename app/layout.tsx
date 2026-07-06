import "./globals.css";
import Link from "next/link";
import { CartProvider } from "./context/cartcontext";
import CartIconCounter from "./components/CartIconCounter.tsx";

export const metadata = {
  title: "T-SHIRT BRAND",
  description: "Modern Minimalist T-Shirt Store",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-height-screen flex flex-col justify-between">
        <CartProvider>
          <header className="w-full flex flex-col items-center pt-6 px-4">
            <div className="text-[11px] font-bold tracking-[2px] uppercase text-neutral-800 mb-3 text-center">
              Free shipping on orders over 1500 EGP
            </div>
            <div className="w-full max-w-[600px] h-[1px] bg-neutral-200 mb-6"></div>

            <div className="w-full max-w-4xl flex justify-between items-center relative mb-8">
              <div className="w-16 hidden md:block"></div> 
              <h1 className="text-4xl md:text-5xl font-bold tracking-[8px] uppercase text-center flex-1">
                <Link href="/">T-SHIRT</Link>
              </h1>
              {/* هنا زرار السلة اللي عملناه في الخطوة 3 هيظهر */}
              <CartIconCounter />
            </div>

            <nav className="flex justify-center items-center gap-x-6 gap-y-3 flex-wrap max-w-2xl text-xs font-bold tracking-[1.5px] text-neutral-500 mb-10">
              <Link href="/collections/all" className="hover:text-black transition-colors duration-300">SHOP</Link>
              <Link href="/about" className="hover:text-black transition-colors duration-300">ABOUT</Link>
              <Link href="/shipping" className="hover:text-black transition-colors duration-300">SHIPPING</Link>
              <Link href="/privacy-policy" className="hover:text-black transition-colors duration-300">PRIVACY POLICY</Link>
              <Link href="/returns-refunds" className="hover:text-black transition-colors duration-300">RETURNS & REFUNDS</Link>
              <Link href="/contact" className="hover:text-black transition-colors duration-300">CONTACT</Link>
            </nav>
          </header>

          <main className="flex-grow w-full max-w-6xl mx-auto px-4">
            {children}
          </main>

          <footer className="w-full flex flex-col items-center py-8 border-t border-neutral-100 mt-20">
            <p className="text-[11px] tracking-widest text-neutral-400 mb-4">© 2026 T-SHIRT</p>
            <div className="flex gap-6 text-xs font-bold tracking-wider text-neutral-600">
              <a href="#" className="hover:text-black transition-colors duration-300">INSTAGRAM</a>
              <a href="#" className="hover:text-black transition-colors duration-300">TIKTOK</a>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}