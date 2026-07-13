
import Link from "next/link";

// بيانات مؤقتة للتيشيرت لحد ما نربط الداتابيز
const products = [
  {
    id: "1",
    slug: "black-tshirt",
    name: "The Perfect Blank Black Boxy Tshirt",
    price: "E£ 590.00",
    image: "/black-t.jpg"
  },
  {
    id: "2",
    slug: "white-tshirt",
    name: "The Perfect Blank White Boxy Tshirt",
    price: "E£ 650.00",
    image: "/white-t.webp"
  }
];

export default function ShopPage() {
  return (
    <div className="w-full py-8 animate-fadeIn">
      {/* عنوان الصفحة */}
      <h1 className="text-xs font-bold tracking-[3px] uppercase mb-12 text-center text-neutral-400">
        Catalog / All Products
      </h1>

      {/* شبكة عرض المنتجات (Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-w-4xl mx-auto">
        {products.map((product) => (
          <Link 
            key={product.id} 
            href={`/products/${product.slug}`} 
            className="group flex flex-col no-underline text-black"
          >
            {/* صورة المنتج مع تأثير الحركية السلسة */}
            <div className="w-full aspect-[3/4] bg-neutral-50 overflow-hidden border border-neutral-100 relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* تفاصيل المنتج تحت الصورة */}
            <div className="mt-4 flex flex-col gap-1 text-center sm:text-left">
              <h3 className="text-xs font-bold tracking-wider uppercase text-neutral-800 group-hover:text-neutral-500 transition-colors duration-300">
                {product.name}
              </h3>
              <p className="text-xs text-neutral-500 font-medium">
                {product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}